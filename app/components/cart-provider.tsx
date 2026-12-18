'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type CartItem = {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  image?: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  updateQty: (id: string, delta: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'nocturne-cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      setItems([]);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem: CartContextValue['addItem'] = (item, qty = 1) => {
    setItems((old) => {
      const existing = old.find((entry) => entry.id === item.id);
      if (existing) {
        return old.map((entry) => (entry.id === item.id ? { ...entry, qty: entry.qty + qty } : entry));
      }
      return [...old, { ...item, qty }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setItems((old) =>
      old
        .map((entry) => (entry.id === id ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0)
    );
  };

  const setQty = (id: string, qty: number) => {
    setItems((old) => old.map((entry) => (entry.id === id ? { ...entry, qty } : entry)).filter((entry) => entry.qty > 0));
  };

  const removeItem = (id: string) => setItems((old) => old.filter((entry) => entry.id !== id));
  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((sum, entry) => sum + entry.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((sum, entry) => sum + entry.price * entry.qty, 0), [items]);

  const value = useMemo<CartContextValue>(
    () => ({ items, count, subtotal, hydrated, addItem, updateQty, setQty, removeItem, clear }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, count, subtotal, hydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
