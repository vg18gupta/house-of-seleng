import Link from "next/link";
import { CheckoutForm } from "../../components/CheckoutForm";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Link
        href="/cart"
        className="text-sm text-maroon-dark/70 hover:text-maroon hover:underline"
      >
        ← Back to bag
      </Link>
      <h1
        className="mt-6 text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Checkout
      </h1>
      <div className="mt-10">
        <CheckoutForm />
      </div>
    </div>
  );
}
