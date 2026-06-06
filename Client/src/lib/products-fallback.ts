import type { Product } from "./products";

/** Used when Google Sheet is unavailable or empty */
export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "paat-silk-mekhela-sador",
    name: "Paat Silk Mekhela Sador",
    category: "mekhela-sador",
    price: 8499,
    description:
      "Elegant two-piece set in lustrous Assam paat silk with traditional motifs. Perfect for Bihu, weddings, and festive gatherings.",
    fabric: "Assam Paat Silk",
    colors: ["Maroon & Gold", "Ivory & Green"],
    sizes: ["Free size (stitched blouse on request)"],
    image:
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80",
    featured: true,
  },
  {
    id: "2",
    slug: "eri-silk-mekhela-sador",
    name: "Eri Silk Mekhela Sador",
    category: "mekhela-sador",
    price: 6499,
    description:
      "Soft, warm eri silk drape with subtle geometric borders — comfortable for all-day wear.",
    fabric: "Eri (Muga blend optional)",
    colors: ["Natural Eri", "Indigo Border"],
    sizes: ["Free size"],
    image:
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
    featured: true,
  },
  {
    id: "3",
    slug: "gamosa-print-kurti",
    name: "Gamosa Print Kurti",
    category: "kurti",
    price: 1899,
    description:
      "Everyday kurti featuring gamosa-inspired borders — a modern nod to Assamese heritage.",
    fabric: "Cotton Slub",
    colors: ["White & Red", "Cream & Maroon"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    featured: true,
  },
  {
    id: "4",
    slug: "handloom-kurti-set",
    name: "Handloom Kurti with Dupatta",
    category: "kurti",
    price: 2799,
    description:
      "Coordinated kurti and dupatta set woven on local looms with xingkhap patterns.",
    fabric: "Handloom Cotton",
    colors: ["Forest Green", "Mustard"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
  },
  {
    id: "5",
    slug: "traditional-seleng-wrap",
    name: "Traditional Seleng Wrap",
    category: "seleng",
    price: 3299,
    description:
      "Classic seleng wrap in handwoven cotton — versatile for daily and ceremonial wear.",
    fabric: "Handwoven Cotton",
    colors: ["Red & Black Border", "Green Stripe"],
    sizes: ["2.5m × 1.1m"],
    image:
      "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80",
    featured: true,
  },
  {
    id: "6",
    slug: "festive-seleng-silk",
    name: "Festive Seleng — Silk Blend",
    category: "seleng",
    price: 4999,
    description:
      "Richer weave with temple borders for puja and family celebrations.",
    fabric: "Silk-Cotton Blend",
    colors: ["Maroon", "Royal Blue"],
    sizes: ["2.5m × 1.1m"],
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80",
  },
];
