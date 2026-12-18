'use client';

import Link from 'next/link';
import { useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import { useWishlist } from './wishlist-provider';
import ProductImage from './product-image';

export default function WishlistPage() {
  const { items, remove, hydrated } = useWishlist();
  const { addItem } = useCart();
  const [added, setAdded] = useState<string | null>(null);
  const add = (product: (typeof items)[number]) => {
    addItem({ id: product.id, name: product.name, variant: product.variant ?? 'Atelier Box', price: product.price, image: product.image });
    setAdded(product.id);
    window.setTimeout(() => setAdded((current) => current === product.id ? null : current), 1400);
  };

  return <><Header /><main className="w-full min-h-[65vh] pt-20 bg-surface">
    <section className="max-w-7xl mx-auto w-full px-margin-mobile lg:px-margin py-space-xl lg:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-md mb-space-xl">
        <div><span className="font-label-md text-label-md uppercase text-primary">Your saved favorites</span><h1 className="font-headline-lg text-headline-lg text-on-surface mt-space-sm">The Wishlist</h1></div>
        {hydrated && items.length > 0 && <span className="font-body-md text-body-md text-on-surface-variant">{items.length} {items.length === 1 ? 'creation' : 'creations'}</span>}
      </div>
      {!hydrated ? <div className="py-20 text-center text-on-surface-variant">Loading your saved creations…</div> : items.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-mobile lg:gap-gutter">
        {items.map((product) => <article className="bg-surface-container rounded-xl p-space-md shadow-md" key={product.id}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-lowest">
            <ProductImage alt={product.name} className="h-full w-full object-cover" src={product.image} label={product.id} />
            <button aria-label={`Remove ${product.name} from wishlist`} className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-lowest/90 text-primary" onClick={() => remove(product.id)} type="button"><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span></button>
          </div>
          <div className="flex items-start justify-between gap-3 pt-space-md"><div className="min-w-0"><h2 className="font-headline-sm text-headline-sm text-on-surface">{product.name}</h2>{product.rating && <p className="mt-1 flex items-center gap-1 font-body-md text-body-md text-on-surface-variant"><span className="material-symbols-outlined text-[17px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>{product.rating.toFixed(1)} / 5</p>}{product.description && <p className="mt-1 line-clamp-2 font-body-md text-body-md text-on-surface-variant">{product.description}</p>}</div><span className="shrink-0 font-price-display text-price-display text-primary">₹{product.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></div>
          <div className="mt-space-md flex gap-2"><button className="flex-1 rounded-lg bg-primary px-3 py-2.5 font-label-lg text-label-lg uppercase text-on-primary transition hover:bg-primary-fixed" onClick={() => add(product)} type="button">{added === product.id ? 'Added to Cart' : 'Add to Cart'}</button><button aria-label={`Remove ${product.name}`} className="rounded-lg bg-surface-container-high px-3 text-on-surface-variant hover:text-primary" onClick={() => remove(product.id)} type="button"><span className="material-symbols-outlined">delete</span></button></div>
        </article>)}
      </div> : <div className="rounded-xl bg-surface-container-low px-space-lg py-16 text-center"><span className="material-symbols-outlined text-4xl text-primary">favorite</span><h2 className="mt-space-md font-headline-md text-headline-md text-on-surface">Your wishlist is waiting</h2><p className="mt-space-sm font-body-md text-body-md text-on-surface-variant">Save the creations you love and find them here anytime.</p><Link className="mt-space-lg inline-flex rounded-lg bg-primary px-6 py-3 font-label-lg text-label-lg uppercase text-on-primary" href="/shop">Explore the Atelier</Link></div>}
    </section>
  </main><Footer /></>;
}
