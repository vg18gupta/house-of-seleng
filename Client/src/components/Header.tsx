"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { Logo } from "./Logo";
import { useCart } from "../lib/cart";

const nav = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-cream-dark/80 bg-cream/95 backdrop-blur-md">
      <div className="pattern-border" />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo size="sm" priority circular />

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wide transition-colors hover:text-maroon ${
                pathname === item.href
                  ? "font-medium text-maroon"
                  : "text-maroon-dark/80"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {status === "authenticated" ? (
            <>
              <Link
                href="/account"
                className="hidden text-sm text-maroon-dark/80 hover:text-maroon sm:inline"
              >
                {session?.user?.name?.split(" ")[0] ?? "Account"}
              </Link>
              <button
                type="button"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="hidden text-xs text-maroon-dark/50 hover:text-maroon sm:inline"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href={`/login?callbackUrl=${encodeURIComponent(pathname)}`}
              className="text-sm text-maroon-dark/80 hover:text-maroon"
            >
              Sign in
            </Link>
          )}
          <Link
            href="/cart"
            className="relative rounded-full border border-maroon/20 px-3 py-1.5 text-sm font-medium text-maroon transition-colors hover:bg-maroon hover:text-cream sm:px-4 sm:py-2"
          >
            Bag
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-forest text-[10px] font-bold text-cream">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
