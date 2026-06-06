import Link from "next/link";
import { Logo } from "./Logo";
import { brand } from "../lib/brand";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-cream-dark bg-maroon text-cream">
      <div className="pattern-border opacity-60" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <Logo size="md" href="/" className="rounded-sm" />
            <p className="mt-3 text-sm text-cream/80">{brand.tagline}</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.2em] uppercase text-cream/60">
              Shop
            </p>
            <ul className="space-y-2 text-sm text-cream/90">
              <li>
                <Link href="/shop?category=mekhela-sador" className="hover:underline">
                  Mekhela Sador
                </Link>
              </li>
              <li>
                <Link href="/shop?category=kurti" className="hover:underline">
                  Kurti
                </Link>
              </li>
              <li>
                <Link href="/shop?category=seleng" className="hover:underline">
                  Seleng
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium tracking-[0.2em] uppercase text-cream/60">
              Connect
            </p>
            <ul className="space-y-2 text-sm text-cream/90">
              <li>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  {brand.instagramHandle}
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  Contact & orders
                </Link>
              </li>
              <li className="text-cream/70">{brand.location}</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-cream/20 pt-6 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} House of Seleng. Handwoven with care in Assam.
        </p>
      </div>
    </footer>
  );
}
