import Link from "next/link";
import { ProductCard } from "../../components/ProductCard";
import { categories, type Category } from "../../lib/brand";
import { getProductsByCategory } from "../../lib/products.server";

type Props = {
  searchParams: Promise<{ category?: string }>;
};

function parseCategory(value?: string): Category {
  const valid: Category[] = ["mekhela-sador", "kurti", "seleng", "all"];
  if (value && valid.includes(value as Category)) return value as Category;
  return "all";
}

export default async function ShopPage({ searchParams }: Props) {
  const params = await searchParams;
  const category = parseCategory(params.category);
  const filtered = await getProductsByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1
        className="text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Shop
      </h1>
      <p className="mt-2 text-maroon-dark/70">
        Curated Assamese wear — order via bag, then confirm on WhatsApp or Instagram DM.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <FilterLink href="/shop" active={category === "all"} label="All" />
        {categories.map((cat) => (
          <FilterLink
            key={cat.id}
            href={`/shop?category=${cat.id}`}
            active={category === cat.id}
            label={cat.label}
          />
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-maroon-dark/60">
          No products in this category yet.
        </p>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterLink({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
        active
          ? "bg-maroon text-cream"
          : "border border-maroon/20 text-maroon hover:bg-maroon/5"
      }`}
    >
      {label}
    </Link>
  );
}
