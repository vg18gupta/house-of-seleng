import { unstable_cache } from "next/cache";
import type { Category } from "./brand";
import { fetchProductsFromGoogleSheet } from "./google-sheets";
import { FALLBACK_PRODUCTS } from "./products-fallback";
import type { Product } from "./products";

async function loadProducts(): Promise<Product[]> {
  try {
    const fromSheet = await fetchProductsFromGoogleSheet();
    if (fromSheet.length > 0) {
      console.info(`[products] Loaded ${fromSheet.length} products from Google Sheet`);
      return fromSheet;
    }
    console.warn("[products] Google Sheet returned no rows; using fallback catalog");
  } catch (error) {
    console.warn("[products] Google Sheet fetch failed; using fallback catalog:", error);
  }
  return FALLBACK_PRODUCTS;
}

const getCachedProducts = unstable_cache(
  loadProducts,
  ["house-of-seleng-products"],
  { revalidate: 60, tags: ["products"] }
);

export async function getProducts(): Promise<Product[]> {
  return getCachedProducts();
}

export async function getProductBySlug(
  slug: string
): Promise<Product | undefined> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug);
}

export async function getProductsByCategory(
  category: Category
): Promise<Product[]> {
  const products = await getProducts();
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.filter((p) => p.featured);
}
