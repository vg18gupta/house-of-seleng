import { Cormorant_Garamond, DM_Sans, Great_Vibes } from "next/font/google";

export const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "600"],
  style: ["normal", "italic"],
});

export const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const script = Great_Vibes({
  subsets: ["latin"],
  variable: "--font-script",
  weight: "400",
});
