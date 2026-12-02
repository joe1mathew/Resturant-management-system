'use client';

import { useWishlist, type WishlistProduct } from './wishlist-provider';

export default function WishlistButton({ product, className = '' }: { product: WishlistProduct; className?: string }) {
  const { has, toggle, hydrated } = useWishlist();
  const saved = hydrated && has(product.id);
  return (
    <button
      aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      aria-pressed={saved}
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-lowest/90 text-primary shadow-md backdrop-blur transition hover:scale-105 hover:bg-surface-container-lowest ${className}`}
      onClick={() => toggle(product)}
      type="button"
    >
      <span className="material-symbols-outlined text-[21px]" style={{ fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
    </button>
  );
}
