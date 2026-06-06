import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductOptions } from "../../../components/ProductOptions";
import { brand } from "../../../lib/brand";
import { formatPrice } from "../../../lib/products";
import { getProductBySlug, getProducts } from "../../../lib/products.server";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/shop"
        className="text-sm text-maroon-dark/70 hover:text-maroon hover:underline"
      >
        ← Back to shop
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-white">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="text-xs tracking-[0.2em] text-forest uppercase">
            {product.category.replace("-", " ")}
          </p>
          <h1
            className="mt-2 text-4xl text-maroon"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {product.name}
          </h1>
          <p className="mt-4 text-2xl font-medium text-maroon">
            {formatPrice(product.price)}
          </p>
          <p className="mt-6 leading-relaxed text-maroon-dark/80">
            {product.description}
          </p>
          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-maroon">Fabric:</dt>
              <dd className="text-maroon-dark/80">{product.fabric}</dd>
            </div>
          </dl>

          <ProductOptions product={product} />

          <p className="mt-6 text-xs text-maroon-dark/60">
            Questions? DM us on{" "}
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-maroon underline-offset-2 hover:underline"
            >
              Instagram
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
