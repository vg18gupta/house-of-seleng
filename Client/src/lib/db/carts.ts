import { ObjectId } from "mongodb";
import { getDb, type DbCart, type DbCartItem } from "../mongodb";

export async function getCart(userId: string): Promise<DbCartItem[]> {
  const db = await getDb();
  const cart = await db.collection<DbCart>("carts").findOne({
    userId: new ObjectId(userId),
  });
  return cart?.items ?? [];
}

export async function addToCart(
  userId: string,
  item: DbCartItem
): Promise<DbCartItem[]> {
  const db = await getDb();
  const uid = new ObjectId(userId);
  const carts = db.collection<DbCart>("carts");

  const cart = await carts.findOne({ userId: uid });
  const items = cart?.items ?? [];

  const existingIndex = items.findIndex(
    (i) =>
      i.productId === item.productId &&
      i.size === item.size &&
      i.color === item.color
  );

  if (existingIndex >= 0) {
    items[existingIndex].quantity = Math.min(
      10,
      items[existingIndex].quantity + item.quantity
    );
  } else {
    items.push(item);
  }

  await carts.updateOne(
    { userId: uid },
    { $set: { items, updatedAt: new Date() } },
    { upsert: true }
  );

  return items;
}

export async function updateCartItemQuantity(
  userId: string,
  productId: string,
  quantity: number
): Promise<DbCartItem[]> {
  const db = await getDb();
  const uid = new ObjectId(userId);
  const carts = db.collection<DbCart>("carts");

  const cart = await carts.findOne({ userId: uid });
  if (!cart) return [];

  let items = cart.items;
  if (quantity <= 0) {
    items = items.filter((i) => i.productId !== productId);
  } else {
    items = items.map((i) =>
      i.productId === productId ? { ...i, quantity } : i
    );
  }

  await carts.updateOne(
    { userId: uid },
    { $set: { items, updatedAt: new Date() } },
    { upsert: true }
  );

  return items;
}

export async function removeFromCart(
  userId: string,
  productId: string
): Promise<DbCartItem[]> {
  return updateCartItemQuantity(userId, productId, 0);
}

export async function clearCart(userId: string): Promise<void> {
  const db = await getDb();
  await db.collection<DbCart>("carts").updateOne(
    { userId: new ObjectId(userId) },
    { $set: { items: [], updatedAt: new Date() } }
  );
}

export function cartSubtotal(items: DbCartItem[]): number {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}
