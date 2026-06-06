import Image from "next/image";
import Link from "next/link";
import type { Product } from "../lib/products";
import { formatPrice } from "../lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm bg-white shadow-sm transition-shadow hover:shadow-md">
      <Link href={`/shop/${product.slug}`} className="relative aspect-[3/4] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.featured && (
          <span className="absolute top-3 left-3 bg-maroon px-2 py-0.5 text-[10px] font-medium tracking-wider text-cream uppercase">
            Featured
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] tracking-[0.15em] text-forest uppercase">
          {product.category.replace("-", " ")}
        </p>
        <Link href={`/shop/${product.slug}`}>
          <h3
            className="mt-1 text-lg text-maroon transition-colors group-hover:text-maroon-dark"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-sm font-medium text-maroon">
          {formatPrice(product.price)}
        </p>
        <Link
          href={`/shop/${product.slug}`}
          className="mt-4 text-xs tracking-wide text-maroon-dark/70 underline-offset-2 hover:text-maroon hover:underline"
        >
          View details →
        </Link>
      </div>
    </article>
  );
}
