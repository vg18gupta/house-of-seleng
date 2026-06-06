import Image from "next/image";
import Link from "next/link";
import { Logo } from "../components/Logo";
import { ProductCard } from "../components/ProductCard";
import { brand, categories } from "../lib/brand";
import { getFeaturedProducts, getProducts } from "../lib/products.server";

export default async function HomePage() {
  const [products, featured] = await Promise.all([
    getProducts(),
    getFeaturedProducts(),
  ]);
  const heroImage = featured[0]?.image ?? products[0]?.image ?? "/logo.jpg";
  return (
    <>
      <section className="relative overflow-hidden bg-maroon text-cream">
        <div className="pattern-border" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div>
            <p className="text-xs tracking-[0.25em] text-cream/70 uppercase">
              Assamese handloom & designer wear
            </p>
            <div className="mt-6">
              <Logo size="lg" href="/" priority className="rounded-sm shadow-md" />
            </div>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-cream/75">
              {brand.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/shop"
                className="rounded-sm bg-cream px-6 py-3 text-sm font-medium tracking-wide text-maroon transition-colors hover:bg-cream-dark"
              >
                Shop collection
              </Link>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm border border-cream/40 px-6 py-3 text-sm tracking-wide text-cream transition-colors hover:bg-cream/10"
              >
                Follow on Instagram
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-cream lg:aspect-square">
            <Image
              src={heroImage}
              alt="Assamese traditional wear"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-maroon/30 to-transparent" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2
          className="text-center text-3xl text-maroon sm:text-4xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Shop by category
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-sm text-maroon-dark/70">
          As seen on{" "}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-maroon underline-offset-2 hover:underline"
          >
            {brand.instagramHandle}
          </a>{" "}
          — Mekhela Sador, Kurti & Seleng
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className="group rounded-sm border border-maroon/10 bg-white p-6 text-center transition-all hover:border-maroon/30 hover:shadow-md"
            >
              <h3
                className="text-xl text-maroon group-hover:text-maroon-dark"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {cat.label}
              </h3>
              <p className="mt-2 text-sm text-maroon-dark/70">{cat.description}</p>
              <span className="mt-4 inline-block text-xs tracking-wide text-forest group-hover:underline">
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream-dark/50 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <h2
              className="text-3xl text-maroon"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Featured pieces
            </h2>
            <Link
              href="/shop"
              className="shrink-0 text-sm tracking-wide text-maroon hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <p
          className="text-2xl italic text-maroon/90"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          &ldquo;Every thread carries the rhythm of Assam&apos;s looms.&rdquo;
        </p>
        <Link
          href="/about"
          className="mt-6 inline-block text-sm tracking-wide text-forest hover:underline"
        >
          Read our story →
        </Link>
      </section>
    </>
  );
}
