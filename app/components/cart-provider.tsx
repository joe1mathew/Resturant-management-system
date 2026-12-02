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

const starterItems: CartItem[] = [
  {
    id: 'obsidian-sea-salt-sable',
    name: 'Obsidian 72% Sea Salt Sablé',
    variant: "12-Piece Collector's Tin",
    price: 48,
    qty: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBFP0waVdK-Y0u2EWAZEWNU4M-_2xEOE0oZmgs_BE394y2NeS2awzgBbXQtymjPsm7t7DtALPJ3LwV7J4bHHjlcs-Jqnl3mp3ZpF3Hn9BHyr1yMxDgeNZhKARq27_goOGRT81QwpCVJHGGTCgn8bV6poW4lbhGtAXuEtxMsbsE84kXpcQS4BTjnOPC5bytuxHYfObzBC6nMndKc0sz-4Z2DKub0KrALy66izisKim_5',
  },
  {
    id: 'noir-hazelnut-praline-shortbread',
    name: 'Noir Hazelnut Praline Shortbread',
    variant: '6-Piece Atelier Box',
    price: 36,
    qty: 1,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCMqLt6YGQIkTtXiGcHRWXhaNscU9gWlK1czaUg_eCgPsp-4Hqsaxn2j_q_zVZ25-5EOCv3Wd9XkG9VvZyHdh6QzTFkASPfN9Xwy1EIGPXWEIzVIxQHsMk2KNt_Sxd3EJwj06vhVNyFyfdvtUWcuIf2-2j0FHRBMuJEB-U5a2Y5X8d536sY_Hgz3pdkpi72T5xMLtcKEuVdGFjlSZKSxVKdK94Mlyl5tyLW1T5GZYc0',
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartItem[];
        if (Array.isArray(parsed)) setItems(parsed);
      } else {
        setItems(starterItems);
      }
    } catch {
      setItems(starterItems);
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
