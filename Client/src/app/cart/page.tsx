"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../lib/cart";
import { formatPrice } from "../../lib/products";

export default function CartPage() {
  const { items, removeItem, updateQuantity, formattedSubtotal, loading } =
    useCart();

  if (loading) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-maroon-dark/60">Loading your bag…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
        <h1
          className="text-3xl text-maroon"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Your bag is empty
        </h1>
        <p className="mt-4 text-maroon-dark/70">
          Explore our Mekhela Sador, Kurti, and Seleng collection.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block rounded-sm bg-maroon px-6 py-3 text-sm font-medium text-cream hover:bg-maroon-dark"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1
        className="text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Your bag
      </h1>

      <ul className="mt-10 divide-y divide-cream-dark">
        {items.map((item) => (
          <li key={item.productId} className="flex gap-4 py-6">
            <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-sm bg-white">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={`/shop/${item.slug}`}
                className="font-medium text-maroon hover:underline"
              >
                {item.name}
              </Link>
              {(item.size || item.color) && (
                <p className="mt-1 text-xs text-maroon-dark/60">
                  {[item.color, item.size].filter(Boolean).join(" · ")}
                </p>
              )}
              <p className="mt-1 text-sm font-medium">
                {formatPrice(item.price * item.quantity)}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  className="h-7 w-7 rounded border border-maroon/20 text-maroon hover:bg-maroon/5"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="text-sm">{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                  className="h-7 w-7 rounded border border-maroon/20 text-maroon hover:bg-maroon/5"
                  aria-label="Increase quantity"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(item.productId)}
                  className="ml-auto text-xs text-maroon-dark/60 hover:text-maroon"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 border-t border-cream-dark pt-6">
        <div className="flex justify-between text-lg font-medium text-maroon">
          <span>Subtotal</span>
          <span>{formattedSubtotal}</span>
        </div>
        <p className="mt-2 text-xs text-maroon-dark/60">
          Shipping calculated at checkout (₹99 pan-India).
        </p>
        <Link
          href="/checkout"
          className="mt-6 block w-full rounded-sm bg-maroon py-3.5 text-center text-sm font-medium tracking-wide text-cream hover:bg-maroon-dark"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
}
