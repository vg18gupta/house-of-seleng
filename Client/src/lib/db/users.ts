import bcrypt from "bcryptjs";
import { ObjectId } from "mongodb";
import { getDb, type DbUser } from "../mongodb";

export async function findUserByEmail(email: string): Promise<DbUser | null> {
  const db = await getDb();
  return db.collection<DbUser>("users").findOne({
    email: email.toLowerCase().trim(),
  });
}

export async function findUserById(id: string): Promise<DbUser | null> {
  const db = await getDb();
  if (!ObjectId.isValid(id)) return null;
  return db.collection<DbUser>("users").findOne({ _id: new ObjectId(id) });
}

export async function createUser(input: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}): Promise<DbUser> {
  const db = await getDb();
  const existing = await findUserByEmail(input.email);
  if (existing) throw new Error("An account with this email already exists");

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user: Omit<DbUser, "_id"> = {
    name: input.name.trim(),
    email: input.email.toLowerCase().trim(),
    phone: input.phone?.trim() || undefined,
    passwordHash,
    createdAt: new Date(),
  };

  const result = await db.collection<Omit<DbUser, "_id">>("users").insertOne(user);
  return { _id: result.insertedId, ...user };
}

export async function verifyPassword(
  user: DbUser,
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, user.passwordHash);
}
