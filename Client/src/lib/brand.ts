export const brand = {
  name: "house of Seleng",
  nameAccent: "Seleng",
  logo: "/logo.jpg",
  logoAlt: "House of Seleng — from Assam's looms to your wardrobe",
  tagline: "from Assam's looms to your wardrobe",
  description:
    "Handpicked Assamese weaves — Mekhela Sador, Kurti, and traditional Seleng — crafted for everyday elegance and celebration.",
  instagram: "https://www.instagram.com/house_of_seleng/",
  instagramHandle: "@house_of_seleng",
  // Replace with your WhatsApp number (country code, no + or spaces)
  whatsappNumber: "919954511317",
  email: "hello@houseofseleng.com",
  location: "Assam, India",
} as const;

export type Category = "mekhela-sador" | "kurti" | "seleng" | "all";

export const categories: {
  id: Category;
  label: string;
  description: string;
}[] = [
  {
    id: "mekhela-sador",
    label: "Mekhela Sador",
    description: "Two-piece drape sets in silk and cotton weaves",
  },
  {
    id: "kurti",
    label: "Kurti",
    description: "Contemporary cuts with Assamese motifs",
  },
  {
    id: "seleng",
    label: "Seleng",
    description: "Traditional wrap garments from the loom",
  },
];
