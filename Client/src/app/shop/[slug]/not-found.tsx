import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <h1 className="text-2xl text-maroon">Product not found</h1>
      <Link href="/shop" className="mt-6 inline-block text-sm text-maroon hover:underline">
        ← Back to shop
      </Link>
    </div>
  );
}
