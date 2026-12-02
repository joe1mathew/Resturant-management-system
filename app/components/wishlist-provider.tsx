'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type WishlistProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
  description?: string;
  rating?: number;
  variant?: string;
};

type WishlistContextValue = {
  items: WishlistProduct[];
  count: number;
  hydrated: boolean;
  has: (id: string) => boolean;
  toggle: (product: WishlistProduct) => void;
  remove: (id: string) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = 'nocturne-wishlist';

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<WishlistProduct[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed.filter((item) => item && typeof item.id === 'string'));
      }
    } catch { /* Ignore malformed saved wishlist data. */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo<WishlistContextValue>(() => ({
    items,
    count: items.length,
    hydrated,
    has: (id) => items.some((item) => item.id === id),
    toggle: (product) => setItems((current) => current.some((item) => item.id === product.id)
      ? current.filter((item) => item.id !== product.id)
      : [...current, product]),
    remove: (id) => setItems((current) => current.filter((item) => item.id !== id)),
  }), [items, hydrated]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
}
