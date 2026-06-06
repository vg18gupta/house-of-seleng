"use client";

import { useState } from "react";
import type { Product } from "../lib/products";
import { AddToCartButton } from "./AddToCartButton";

export function ProductOptions({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);

  return (
    <div className="mt-8 space-y-6">
      {product.colors.length > 0 && (
        <div>
          <label className="text-xs font-medium tracking-[0.15em] text-maroon uppercase">
            Colour
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                  color === c
                    ? "border-maroon bg-maroon text-cream"
                    : "border-maroon/20 text-maroon hover:border-maroon/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div>
          <label className="text-xs font-medium tracking-[0.15em] text-maroon uppercase">
            Size
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-sm border px-3 py-1.5 text-sm transition-colors ${
                  size === s
                    ? "border-maroon bg-maroon text-cream"
                    : "border-maroon/20 text-maroon hover:border-maroon/40"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <AddToCartButton
        product={product}
        selectedSize={size}
        selectedColor={color}
      />
    </div>
  );
}
