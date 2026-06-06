import { auth } from "../../../auth";
import { NextResponse } from "next/server";
import {
  addToCart,
  cartSubtotal,
  getCart,
  removeFromCart,
  updateCartItemQuantity,
} from "../../../lib/db/carts";
import { addToCartSchema, updateCartSchema } from "../../../lib/validations";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const items = await getCart(session.user.id);
    const subtotal = cartSubtotal(items);
    return NextResponse.json({ items, subtotal });
  } catch (error) {
    console.error("[cart GET]", error);
    return NextResponse.json({ error: "Failed to load cart" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = addToCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message ?? "Invalid item" },
        { status: 400 }
      );
    }

    const items = await addToCart(session.user.id, parsed.data);
    return NextResponse.json({ items, subtotal: cartSubtotal(items) });
  } catch (error) {
    console.error("[cart POST]", error);
    return NextResponse.json({ error: "Failed to add item" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updateCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid update" }, { status: 400 });
    }

    const items = await updateCartItemQuantity(
      session.user.id,
      parsed.data.productId,
      parsed.data.quantity
    );
    return NextResponse.json({ items, subtotal: cartSubtotal(items) });
  } catch (error) {
    console.error("[cart PATCH]", error);
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get("productId");
    if (!productId) {
      return NextResponse.json({ error: "productId required" }, { status: 400 });
    }

    const items = await removeFromCart(session.user.id, productId);
    return NextResponse.json({ items, subtotal: cartSubtotal(items) });
  } catch (error) {
    console.error("[cart DELETE]", error);
    return NextResponse.json({ error: "Failed to remove item" }, { status: 500 });
  }
}
