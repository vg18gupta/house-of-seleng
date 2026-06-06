import type { Metadata } from "next";
import { CartProvider } from "../lib/cart";
import { brand } from "../lib/brand";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { SessionProvider } from "../components/SessionProvider";
import { sans, script, serif } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "House of Seleng | Assamese Mekhela Sador, Kurti & Seleng",
    template: "%s | House of Seleng",
  },
  description: brand.description,
  openGraph: {
    title: "House of Seleng",
    description: brand.tagline,
    type: "website",
    images: [{ url: brand.logo, alt: brand.logoAlt }],
  },
  icons: {
    icon: brand.logo,
    apple: brand.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${script.variable}`}
    >
      <body className={`${sans.className} flex min-h-screen flex-col`}>
        <SessionProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
