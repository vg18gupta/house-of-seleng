import Link from "next/link";
import { brand } from "../../lib/brand";

export const metadata = {
  title: "Our Story",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1
        className="text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Our story
      </h1>
      <div className="mt-8 space-y-6 leading-relaxed text-maroon-dark/85">
        <p>
          <strong className="text-maroon">House of Seleng</strong> celebrates the
          weaving traditions of Assam — bringing Mekhela Sador, Kurti, and
          traditional Seleng from local looms to wardrobes across India and
          beyond.
        </p>
        <p>{brand.tagline}</p>
        <p>
          Each piece reflects the motifs, colours, and craftsmanship that define
          Assamese textile heritage — whether you are dressing for Bihu, a
          wedding, or everyday elegance.
        </p>
        <p>
          We share new arrivals and custom orders on{" "}
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-maroon underline-offset-2 hover:underline"
          >
            {brand.instagramHandle}
          </a>
          . Browse the shop here, add to your bag, and message us to confirm
          size, fabric, and delivery.
        </p>
      </div>
      <Link
        href="/shop"
        className="mt-10 inline-block rounded-sm bg-maroon px-6 py-3 text-sm font-medium text-cream hover:bg-maroon-dark"
      >
        Shop the collection
      </Link>
    </div>
  );
}
