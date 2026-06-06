"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import type { Product } from "../lib/products";
import { useCart } from "../lib/cart";

type Props = {
  product: Product;
  selectedSize?: string;
  selectedColor?: string;
};

export function AddToCartButton({
  product,
  selectedSize,
  selectedColor,
}: Props) {
  const { addItem } = useCart();
  const { status } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [added, setAdded] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleAdd() {
    if (status !== "authenticated") {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }

    setBusy(true);
    const ok = await addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
    setBusy(false);

    if (ok) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={busy}
      className="w-full rounded-sm bg-maroon px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors hover:bg-maroon-dark disabled:opacity-60"
    >
      {busy ? "Adding…" : added ? "Added to bag ✓" : status === "authenticated" ? "Add to bag" : "Sign in to add to bag"}
    </button>
  );
}
