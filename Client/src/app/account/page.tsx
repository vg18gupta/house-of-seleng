"use client";

import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function AccountPage() {
  const { data: session } = useSession();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <h1
        className="text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        My account
      </h1>
      <div className="mt-8 rounded-sm border border-maroon/10 bg-white p-6">
        <p className="text-sm text-maroon-dark/60">Signed in as</p>
        <p className="mt-1 text-lg font-medium text-maroon">{session?.user?.name}</p>
        <p className="text-sm text-maroon-dark/80">{session?.user?.email}</p>
        {session?.user?.phone && (
          <p className="text-sm text-maroon-dark/80">{session.user.phone}</p>
        )}
      </div>
      <ul className="mt-6 space-y-3">
        <li>
          <Link
            href="/account/orders"
            className="block rounded-sm border border-maroon/10 bg-white px-5 py-4 text-maroon hover:border-maroon/30"
          >
            My orders →
          </Link>
        </li>
        <li>
          <Link
            href="/cart"
            className="block rounded-sm border border-maroon/10 bg-white px-5 py-4 text-maroon hover:border-maroon/30"
          >
            My bag →
          </Link>
        </li>
      </ul>
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="mt-8 text-sm text-maroon-dark/60 hover:text-maroon"
      >
        Sign out
      </button>
    </div>
  );
}
