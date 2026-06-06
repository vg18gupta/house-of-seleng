import type { Category } from "./brand";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Exclude<Category, "all">;
  price: number;
  description: string;
  fabric: string;
  colors: string[];
  sizes: string[];
  image: string;
  featured?: boolean;
};

/** Local path (`/…`) or absolute URL */
export function isLocalImage(src: string): boolean {
  return src.startsWith("/");
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
