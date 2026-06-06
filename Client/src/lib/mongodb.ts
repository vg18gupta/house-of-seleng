import { MongoClient, type Db } from "mongodb";

const uri = process.env.MONGODB_URI;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createClient(): Promise<MongoClient> {
  if (!uri) {
    return Promise.reject(new Error("MONGODB_URI is not set"));
  }
  const client = new MongoClient(uri);
  return client.connect();
}

const clientPromise =
  global._mongoClientPromise ?? (uri ? createClient() : undefined);

if (process.env.NODE_ENV !== "production" && clientPromise) {
  global._mongoClientPromise = clientPromise;
}

export async function getDb(): Promise<Db> {
  if (!clientPromise) {
    throw new Error(
      "MONGODB_URI is not configured. Add it to .env.local — see .env.example"
    );
  }
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB_NAME ?? "house_of_seleng");
}

export type DbUser = {
  _id: import("mongodb").ObjectId;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  createdAt: Date;
};

export type DbCartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
};

export type DbCart = {
  _id?: import("mongodb").ObjectId;
  userId: import("mongodb").ObjectId;
  items: DbCartItem[];
  updatedAt: Date;
};

export type ShippingAddress = {
  fullName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type DbOrderItem = DbCartItem;

export type DbOrder = {
  _id?: import("mongodb").ObjectId;
  userId: import("mongodb").ObjectId;
  items: DbOrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: "pending" | "paid" | "failed" | "shipped" | "delivered" | "cancelled";
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  paidAt?: Date;
};
