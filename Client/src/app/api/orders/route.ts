import { auth } from "../../../auth";
import { NextResponse } from "next/server";
import { getOrdersByUser } from "../../../lib/db/orders";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await getOrdersByUser(session.user.id);
    return NextResponse.json({
      orders: orders.map((o) => ({
        id: o._id!.toString(),
        items: o.items,
        shippingAddress: o.shippingAddress,
        subtotal: o.subtotal,
        shippingFee: o.shippingFee,
        total: o.total,
        status: o.status,
        createdAt: o.createdAt,
        paidAt: o.paidAt,
      })),
    });
  } catch (error) {
    console.error("[orders GET]", error);
    return NextResponse.json({ error: "Failed to load orders" }, { status: 500 });
  }
}
