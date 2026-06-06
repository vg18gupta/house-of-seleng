"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "../lib/cart";
import { formatPrice } from "../lib/products";
import type { ShippingInput } from "../lib/validations";

const SHIPPING_FEE = 99;

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

type RazorpayInstance = {
  open: () => void;
  on: (event: string, handler: (response: RazorpayPaymentResponse) => void) => void;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color?: string };
  handler: (response: RazorpayPaymentResponse) => void;
};

type RazorpayPaymentResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutForm() {
  const { items, subtotal, loading } = useCart();
  const router = useRouter();
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [shipping, setShipping] = useState<ShippingInput>({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "Assam",
    pincode: "",
  });

  const total = subtotal + SHIPPING_FEE;

  function updateField<K extends keyof ShippingInput>(key: K, value: ShippingInput[K]) {
    setShipping((prev) => ({ ...prev, [key]: value }));
  }

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setPaying(true);

    try {
      const orderRes = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shippingAddress: shipping }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        setError(orderData.error ?? "Could not start checkout");
        setPaying(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setError("Payment gateway failed to load");
        setPaying(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "House of Seleng",
        description: "Assamese handloom order",
        order_id: orderData.razorpayOrderId,
        prefill: orderData.customer,
        theme: { color: "#6b1d2a" },
        handler: async (response) => {
          const verifyRes = await fetch("/api/payments", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              orderId: orderData.orderId,
            }),
          });

          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            router.push(`/checkout/success?orderId=${orderData.orderId}`);
          } else {
            setError(verifyData.error ?? "Payment verification failed");
            setPaying(false);
          }
        },
      });

      rzp.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setPaying(false);
      });

      rzp.open();
      setPaying(false);
    } catch {
      setError("Something went wrong. Please try again.");
      setPaying(false);
    }
  }

  if (loading) {
    return <p className="text-center text-maroon-dark/60">Loading checkout…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="text-center">
        <p className="text-maroon-dark/70">Your bag is empty.</p>
        <Link href="/shop" className="mt-4 inline-block text-maroon hover:underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handlePay} className="grid gap-10 lg:grid-cols-5">
      <div className="space-y-6 lg:col-span-3">
        <h2
          className="text-2xl text-maroon"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Delivery details
        </h2>

        {error && (
          <p className="rounded-sm bg-maroon/10 px-4 py-3 text-sm text-maroon">{error}</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required className="sm:col-span-2">
            <input
              required
              value={shipping.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Mobile number" required>
            <input
              required
              type="tel"
              pattern="[6-9][0-9]{9}"
              value={shipping.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="PIN code" required>
            <input
              required
              pattern="\d{6}"
              value={shipping.pincode}
              onChange={(e) => updateField("pincode", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Address line 1" required className="sm:col-span-2">
            <input
              required
              value={shipping.addressLine1}
              onChange={(e) => updateField("addressLine1", e.target.value)}
              placeholder="House no., street, area"
              className={inputClass}
            />
          </Field>
          <Field label="Address line 2" className="sm:col-span-2">
            <input
              value={shipping.addressLine2 ?? ""}
              onChange={(e) => updateField("addressLine2", e.target.value)}
              placeholder="Landmark (optional)"
              className={inputClass}
            />
          </Field>
          <Field label="City" required>
            <input
              required
              value={shipping.city}
              onChange={(e) => updateField("city", e.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="State" required>
            <input
              required
              value={shipping.state}
              onChange={(e) => updateField("state", e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      <aside className="h-fit rounded-sm border border-maroon/10 bg-white p-6 lg:col-span-2">
        <h2
          className="text-xl text-maroon"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Order summary
        </h2>
        <ul className="mt-4 space-y-3">
          {items.map((item) => (
            <li key={item.productId} className="flex gap-3 text-sm">
              <div className="relative h-14 w-11 shrink-0 overflow-hidden rounded-sm">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="44px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-maroon">{item.name}</p>
                <p className="text-xs text-maroon-dark/60">
                  Qty {item.quantity}
                  {item.size ? ` · ${item.size}` : ""}
                </p>
              </div>
              <p className="shrink-0">{formatPrice(item.price * item.quantity)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-2 border-t border-cream-dark pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd>{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd>{formatPrice(SHIPPING_FEE)}</dd>
          </div>
          <div className="flex justify-between text-base font-medium text-maroon">
            <dt>Total</dt>
            <dd>{formatPrice(total)}</dd>
          </div>
        </dl>
        <button
          type="submit"
          disabled={paying}
          className="mt-6 w-full rounded-sm bg-maroon py-3.5 text-sm font-medium text-cream hover:bg-maroon-dark disabled:opacity-60"
        >
          {paying ? "Processing…" : `Pay ${formatPrice(total)}`}
        </button>
        <p className="mt-3 text-center text-xs text-maroon-dark/50">
          Secure payment via Razorpay (UPI, cards, netbanking)
        </p>
      </aside>
    </form>
  );
}

const inputClass =
  "w-full rounded-sm border border-maroon/20 bg-cream/30 px-4 py-2.5 text-sm outline-none focus:border-maroon";

function Field({
  label,
  required,
  className = "",
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label className="text-xs font-medium tracking-wide text-maroon uppercase">
        {label}
        {required && " *"}
      </label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}
