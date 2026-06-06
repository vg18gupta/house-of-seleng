import { brand } from "../../lib/brand";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1
        className="text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Contact & orders
      </h1>
      <p className="mt-4 text-maroon-dark/80">
        We take orders through Instagram DM and WhatsApp — perfect for custom
        sizes, blouse stitching, and fabric questions.
      </p>

      <ul className="mt-10 space-y-6">
        <li className="rounded-sm border border-maroon/10 bg-white p-6">
          <p className="text-xs font-medium tracking-[0.2em] text-forest uppercase">
            Instagram
          </p>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-lg text-maroon hover:underline"
          >
            {brand.instagramHandle}
          </a>
          <p className="mt-2 text-sm text-maroon-dark/70">
            DM for availability, custom orders, and styling help.
          </p>
        </li>
        <li className="rounded-sm border border-maroon/10 bg-white p-6">
          <p className="text-xs font-medium tracking-[0.2em] text-forest uppercase">
            Location
          </p>
          <p className="mt-2 text-maroon">{brand.location}</p>
          <p className="mt-2 text-sm text-maroon-dark/70">
            Pan-India shipping available. Details confirmed at checkout.
          </p>
        </li>
      </ul>
    </div>
  );
}
