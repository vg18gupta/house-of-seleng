"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useSession } from "next-auth/react";
import { formatPrice } from "./products";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
};

type CartContextValue = {
  items: CartItem[];
  loading: boolean;
  isAuthenticated: boolean;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => Promise<boolean>;
  removeItem: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  refreshCart: () => Promise<void>;
  totalItems: number;
  subtotal: number;
  formattedSubtotal: string;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshCart = useCallback(async () => {
    if (status !== "authenticated") {
      setItems([]);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = (await res.json()) as { items: CartItem[] };
        setItems(data.items);
      }
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, [status]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart, session?.user?.id]);

  const addItem = useCallback(
    async (item: Omit<CartItem, "quantity"> & { quantity?: number }) => {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...item, quantity: item.quantity ?? 1 }),
      });

      if (res.status === 401) return false;

      if (res.ok) {
        const data = (await res.json()) as { items: CartItem[] };
        setItems(data.items);
        return true;
      }
      return false;
    },
    []
  );

  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    const res = await fetch("/api/cart", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });

    if (res.ok) {
      const data = (await res.json()) as { items: CartItem[] };
      setItems(data.items);
    }
  }, []);

  const removeItem = useCallback(async (productId: string) => {
    const res = await fetch(`/api/cart?productId=${productId}`, {
      method: "DELETE",
    });

    if (res.ok) {
      const data = (await res.json()) as { items: CartItem[] };
      setItems(data.items);
    }
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      loading,
      isAuthenticated: status === "authenticated",
      addItem,
      removeItem,
      updateQuantity,
      refreshCart,
      totalItems,
      subtotal,
      formattedSubtotal: formatPrice(subtotal),
    }),
    [
      items,
      loading,
      status,
      addItem,
      removeItem,
      updateQuantity,
      refreshCart,
      totalItems,
      subtotal,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
