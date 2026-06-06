import { auth } from "../../../auth";
import { NextResponse } from "next/server";
import { cartSubtotal, getCart } from "../../../lib/db/carts";
import {
  createOrder,
  getOrderByRazorpayId,
  SHIPPING_FEE,
} from "../../../lib/db/orders";
import { shippingSchema } from "../../../lib/validations";
import Razorpay from "razorpay";

function getRazorpay() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw new Error("Razorpay keys not configured");
  }
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = shippingSchema.safeParse(body.shippingAddress);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Invalid address" },
        { status: 400 }
      );
    }

    const items = await getCart(session.user.id);
    if (items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const subtotal = cartSubtotal(items);
    const total = subtotal + SHIPPING_FEE;
    const amountPaise = Math.round(total * 100);

    const dbOrder = await createOrder({
      userId: session.user.id,
      items,
      shippingAddress: parsed.data,
      subtotal,
      shippingFee: SHIPPING_FEE,
    });

    const razorpay = getRazorpay();
    const razorpayOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: dbOrder._id!.toString().slice(-12),
      notes: {
        orderId: dbOrder._id!.toString(),
        userId: session.user.id,
      },
    });

    const { getDb } = await import("../../../lib/mongodb");
    const db = await getDb();
    await db.collection("orders").updateOne(
      { _id: dbOrder._id },
      { $set: { razorpayOrderId: razorpayOrder.id } }
    );

    return NextResponse.json({
      orderId: dbOrder._id!.toString(),
      razorpayOrderId: razorpayOrder.id,
      amount: amountPaise,
      currency: "INR",
      keyId: process.env.RAZORPAY_KEY_ID,
      customer: {
        name: parsed.data.fullName,
        email: session.user.email,
        contact: parsed.data.phone,
      },
    });
  } catch (error) {
    console.error("[payments/create-order]", error);
    const message =
      error instanceof Error ? error.message : "Payment setup failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !orderId) {
      return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json({ error: "Payment not configured" }, { status: 500 });
    }

    const crypto = await import("crypto");
    const expected = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expected !== razorpay_signature) {
      return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
    }

    const dbOrder = await getOrderByRazorpayId(razorpay_order_id);
    if (!dbOrder || dbOrder._id!.toString() !== orderId) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (dbOrder.userId.toString() !== session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const { markOrderPaid } = await import("../../../lib/db/orders");
    const { clearCart } = await import("../../../lib/db/carts");

    const paid = await markOrderPaid(orderId, razorpay_payment_id);
    if (!paid) {
      return NextResponse.json({ error: "Order already processed" }, { status: 400 });
    }

    await clearCart(session.user.id);

    return NextResponse.json({
      success: true,
      orderId,
    });
  } catch (error) {
    console.error("[payments/verify]", error);
    return NextResponse.json({ error: "Payment verification failed" }, { status: 500 });
  }
}
