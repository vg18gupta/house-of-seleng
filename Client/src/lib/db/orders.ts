import { ObjectId } from "mongodb";
import { getDb, type DbOrder, type ShippingAddress } from "../mongodb";
import type { DbCartItem } from "../mongodb";

export async function createOrder(input: {
  userId: string;
  items: DbCartItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  razorpayOrderId?: string;
}): Promise<DbOrder> {
  const db = await getDb();
  const order: Omit<DbOrder, "_id"> = {
    userId: new ObjectId(input.userId),
    items: input.items,
    shippingAddress: input.shippingAddress,
    subtotal: input.subtotal,
    shippingFee: input.shippingFee,
    total: input.subtotal + input.shippingFee,
    status: "pending",
    razorpayOrderId: input.razorpayOrderId,
    createdAt: new Date(),
  };

  const result = await db.collection<Omit<DbOrder, "_id">>("orders").insertOne(order);
  return { _id: result.insertedId, ...order };
}

export async function markOrderPaid(
  orderId: string,
  razorpayPaymentId: string
): Promise<DbOrder | null> {
  const db = await getDb();
  if (!ObjectId.isValid(orderId)) return null;

  const result = await db.collection<DbOrder>("orders").findOneAndUpdate(
    { _id: new ObjectId(orderId), status: "pending" },
    {
      $set: {
        status: "paid",
        razorpayPaymentId,
        paidAt: new Date(),
      },
    },
    { returnDocument: "after" }
  );

  return result ?? null;
}

export async function getOrderById(
  orderId: string,
  userId: string
): Promise<DbOrder | null> {
  const db = await getDb();
  if (!ObjectId.isValid(orderId)) return null;

  return db.collection<DbOrder>("orders").findOne({
    _id: new ObjectId(orderId),
    userId: new ObjectId(userId),
  });
}

export async function getOrdersByUser(userId: string): Promise<DbOrder[]> {
  const db = await getDb();
  return db
    .collection<DbOrder>("orders")
    .find({ userId: new ObjectId(userId) })
    .sort({ createdAt: -1 })
    .toArray();
}

export async function getOrderByRazorpayId(
  razorpayOrderId: string
): Promise<DbOrder | null> {
  const db = await getDb();
  return db.collection<DbOrder>("orders").findOne({ razorpayOrderId });
}

export const SHIPPING_FEE = 99;
