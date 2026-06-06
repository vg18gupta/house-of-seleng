"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "../../../lib/products";

type Order = {
  id: string;
  items: { name: string; quantity: number; price: number }[];
  shippingAddress: {
    fullName: string;
    city: string;
    state: string;
    pincode: string;
  };
  total: number;
  status: string;
  createdAt: string;
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => r.json())
      .then((data) => setOrders(data.orders ?? []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        href="/account"
        className="text-sm text-maroon-dark/70 hover:text-maroon hover:underline"
      >
        ← My account
      </Link>
      <h1
        className="mt-6 text-4xl text-maroon"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        My orders
      </h1>

      {loading ? (
        <p className="mt-10 text-maroon-dark/60">Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="mt-10 text-center">
          <p className="text-maroon-dark/70">No orders yet.</p>
          <Link href="/shop" className="mt-4 inline-block text-maroon hover:underline">
            Start shopping
          </Link>
        </div>
      ) : (
        <ul className="mt-10 space-y-4">
          {orders.map((order) => (
            <li
              key={order.id}
              className="rounded-sm border border-maroon/10 bg-white p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-maroon-dark/60">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-1 font-medium text-maroon">
                    {order.items.map((i) => i.name).join(", ")}
                  </p>
                  <p className="mt-1 text-xs text-maroon-dark/60">
                    Ship to {order.shippingAddress.city},{" "}
                    {order.shippingAddress.state} —{" "}
                    {order.shippingAddress.pincode}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-maroon">{formatPrice(order.total)}</p>
                  <StatusBadge status={order.status} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    paid: "bg-forest/10 text-forest",
    pending: "bg-gold/20 text-maroon",
    shipped: "bg-maroon/10 text-maroon",
    delivered: "bg-forest/10 text-forest",
    failed: "bg-maroon/20 text-maroon-dark",
    cancelled: "bg-maroon-dark/10 text-maroon-dark/60",
  };

  return (
    <span
      className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase ${
        colors[status] ?? "bg-cream-dark text-maroon-dark/70"
      }`}
    >
      {status}
    </span>
  );
}
