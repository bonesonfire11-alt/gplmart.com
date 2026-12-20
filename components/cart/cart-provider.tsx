"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  cartKey,
  cartStorageKey,
  cartTotalPaise,
  getStoreItem,
  type CartItem,
  type CartKind,
  type StoreItem,
} from "@/lib/store";

interface CartLine extends CartItem {
  item?: StoreItem;
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  totalPaise: number;
  hydrated: boolean;
  add: (kind: CartKind, slug: string, qty?: number) => void;
  setQty: (kind: CartKind, slug: string, qty: number) => void;
  remove: (kind: CartKind, slug: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function load(): CartItem[] {
  try {
    const raw = localStorage.getItem(cartStorageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((e) => (e.kind === "sw" || e.kind === "dp") && typeof e.slug === "string")
      .map((e) => ({ kind: e.kind, slug: e.slug, qty: Math.min(Math.max(e.qty || 1, 1), 10) }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setItems(load());
      setHydrated(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(cartStorageKey, JSON.stringify(items));
  }, [items, hydrated]);

  const add = useCallback((kind: CartKind, slug: string, qty = 1) => {
    setItems((prev) => {
      const key = cartKey(kind, slug);
      const idx = prev.findIndex((e) => cartKey(e.kind, e.slug) === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx]!, qty: Math.min(next[idx]!.qty + qty, 10) };
        return next;
      }
      return [...prev, { kind, slug, qty }];
    });
  }, []);

  const setQty = useCallback((kind: CartKind, slug: string, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((e) => cartKey(e.kind, e.slug) !== cartKey(kind, slug))
        : prev.map((e) => (cartKey(e.kind, e.slug) === cartKey(kind, slug) ? { ...e, qty: Math.min(qty, 10) } : e)),
    );
  }, []);

  const remove = useCallback((kind: CartKind, slug: string) => {
    setItems((prev) => prev.filter((e) => cartKey(e.kind, e.slug) !== cartKey(kind, slug)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const lines = useMemo<CartLine[]>(
    () => items.map((e) => ({ ...e, item: getStoreItem(e.kind, e.slug) })),
    [items],
  );
  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      totalPaise: cartTotalPaise(lines.flatMap((l) => (l.item ? [{ item: l.item, qty: l.qty }] : []))),
      hydrated,
      add,
      setQty,
      remove,
      clear,
    }),
    [lines, hydrated, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
