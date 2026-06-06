import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";
import { findUserByEmail, verifyPassword } from "./lib/db/users";
import { loginSchema } from "./lib/validations";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        try {
          const user = await findUserByEmail(parsed.data.email);
          if (!user) return null;

          const valid = await verifyPassword(user, parsed.data.password);
          if (!valid) return null;

          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            phone: user.phone,
          };
        } catch {
          return null;
        }
      },
    }),
  ],
});
