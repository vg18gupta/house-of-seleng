import Link from "next/link";

export const metadata = { title: "Order confirmed" };

type Props = {
  searchParams: Promise<{ orderId?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const { orderId } = await searchParams;

  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-2xl text-forest">
        ✓
      </div>
      <h1
        className="mt-6 text-3xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Thank you for your order!
      </h1>
      <p className="mt-4 text-maroon-dark/80">
        Your payment was successful. We&apos;ll prepare your handloom pieces and
        ship them to your delivery address soon.
      </p>
      {orderId && (
        <p className="mt-2 text-sm text-maroon-dark/60">
          Order ID: <span className="font-mono">{orderId}</span>
        </p>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link
          href="/account/orders"
          className="rounded-sm bg-maroon px-6 py-3 text-sm font-medium text-cream hover:bg-maroon-dark"
        >
          View my orders
        </Link>
        <Link
          href="/shop"
          className="rounded-sm border border-maroon/20 px-6 py-3 text-sm font-medium text-maroon hover:bg-maroon/5"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
