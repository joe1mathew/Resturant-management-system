'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import WishlistButton from './wishlist-button';
import { getItems } from '../lib/api';
import type { Product } from '../lib/types';
import ProductImage from './product-image';

export default function HomePage() {
  const { addItem } = useCart();
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    getItems().then(setFeaturedProducts).catch((error: unknown) => {
      setToast(error instanceof Error ? error.message : 'Could not load products.');
    });
  }, []);

  const addToCart = (item: { id: string; name: string; price: number; variant: string }, image?: string) => {
    addItem({ ...item, image });
    setToast(`${item.name} added to your tasting bag.`);
    setAddedId(item.id);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
    addedTimer.current = setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          {/* Hero */}
          <section className="relative w-full -mt-20 pt-20 min-h-[901px] flex items-end overflow-hidden bg-surface-container-lowest">
            <div
              className="absolute inset-0 bg-cover bg-center scale-105"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD8pe2Zn1LxYrbhxpoo8g5IGBeRV3ut2omsSjsS-mBByq1RipVDVYxWdDLSVaLKfNyMaQXZ8zLOgyEUj2kx8sJ2yMkJaf0pPX2wQhxu_7OPPxP7Gz3NjRO0U4K6HNyJcy-23n-7up40LphuZ_BGkA9Kl1swb_K5vztLAvVcDeYTTwqDw2Nv055LjQSjk0M1tdieKcPg_b966OYMr8svlpzVUs_UBEY0AXbQtzHFMYj1')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/65 to-surface/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-surface/90 via-surface/40 to-transparent" />
            <div className="relative z-10 w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin pb-20 pt-32">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
                <div className="lg:col-span-8 flex flex-col items-start gap-space-lg">
                  <div className="flex items-center gap-space-md">
                    <span className="font-label-md text-label-md uppercase text-primary">Atelier Batch No. 14</span>
                    <span className="text-outline">â€¢</span>
                    <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                      Single-Origin Cacao
                    </span>
                  </div>
                  <h1 className="font-display-lg text-display-lg text-on-surface max-w-2xl">
                    Nocturnal Indulgence, Baked to Precision.
                  </h1>
                  <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                    Small-batch artisanal cookies crafted with 72% Venezuelan cacao, cultured Normandy butter, and
                    toasted hazelnut praline. Delivered warm from our midnight ovens.
                  </p>
                  <div className="flex flex-wrap items-center gap-space-lg pt-space-sm">
                    <Link
                      className="group relative inline-flex items-center gap-space-md bg-primary text-on-primary px-8 py-4 rounded-lg font-label-lg text-label-lg uppercase transition-all duration-300 hover:bg-primary-fixed shadow-xl"
                      href="/shop"
                    >
                      <span>Shop Cookies</span>
                      <span className="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">
                        arrow_forward
                      </span>
                    </Link>
                    <a
                      className="inline-flex items-center gap-space-sm bg-surface-container/90 backdrop-blur-md text-on-surface px-7 py-4 rounded-lg font-label-lg text-label-lg uppercase transition-all duration-300 hover:bg-surface-container-high"
                      href="#best-sellers"
                    >
                      <span>Explore Gift Tins</span>
                    </a>
                  </div>
                </div>
                <div className="hidden lg:flex lg:col-span-4 justify-end">
                  <div className="bg-surface-container/85 backdrop-blur-xl p-space-lg rounded-xl shadow-xl max-w-xs flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md uppercase text-primary">Tasting Note</span>
                      <span
                        className="material-symbols-outlined text-primary text-[18px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                    </div>
                    <p className="font-headline-sm text-headline-sm text-on-surface">Obsidian Sea Salt</p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Crisp caramelized edges giving way to a molten dark ganache core.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md text-label-md uppercase text-primary">01 / Curated Profiles</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">The Four Expressions</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Each collection explores a distinct textural contrast, from crisp browned-butter lace to molten
                single-origin centers.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {featuredProducts.slice(0, 4).map((product, index) => (
                <Link
                  key={product.itemId}
                  className={`group relative flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-md transition-all duration-500 hover:bg-surface-container-high ${index % 2 ? 'lg:mt-8' : ''}`}
                  href="/shop"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container-lowest">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <ProductImage src={product.imgUrl} alt={product.name} label={product.itemId} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-space-lg flex flex-col gap-space-xs -mt-10 relative z-10">
                    <span className="font-label-md text-label-md uppercase text-primary">{Number(product.stock) > 0 ? 'In stock' : 'Out of stock'}</span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-300">
                      {product.name}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">Item ID · {product.itemId} · ₹{Number(product.price).toLocaleString('en-IN')}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Featured */}
          <section className="w-full bg-surface-container-low py-28">
            <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-md text-label-md uppercase text-primary">02 / Tonight&apos;s Bake</span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">Featured Creations</h2>
                </div>
                <Link
                  className="inline-flex items-center gap-space-sm font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
                  href="/shop"
                >
                  <span>View Full Atelier</span>
                  <span className="material-symbols-outlined text-[18px]">east</span>
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {featuredProducts.slice(0, 4).map((product) => (
                  <article
                    key={product.itemId}
                    className="group flex flex-col bg-surface-container rounded-xl p-space-md shadow-md transition-all duration-500 hover:bg-surface-container-high"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-container-lowest mb-space-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <ProductImage src={product.imgUrl} alt={product.name} label={product.itemId} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                      <WishlistButton className="absolute right-3 top-3 z-10" product={{ id: product.itemId, name: product.name, price: Number(product.price), image: product.imgUrl, description: '', variant: 'Atelier Box' }} />
                    </div>
                    <div className="flex flex-col flex-1 justify-between gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                          Item ID · {product.itemId}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">
                          <Link className="hover:text-primary transition-colors duration-300" href="/shop">
                            {product.name}
                          </Link>
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Stock: {product.stock}</p>
                      </div>
                      <div className="flex items-center justify-between pt-space-sm">
                        <span className="font-price-display text-price-display text-primary">
                          ₹{Number(product.price).toLocaleString('en-IN')}
                        </span>
                        <button
                          className="inline-flex items-center gap-space-xs bg-primary text-on-primary px-4 py-2.5 rounded-lg font-label-md text-label-md uppercase transition-all duration-300 hover:bg-primary-fixed opacity-90"
                          onClick={() => addToCart({ id: product.itemId, name: product.name, price: Number(product.price), variant: 'Atelier Box' }, product.imgUrl)}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {addedId === product.itemId ? 'check' : 'add_shopping_cart'}
                          </span>
                          <span>{addedId === product.itemId ? 'Added' : 'Add to Cart'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Best sellers */}
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin py-28" id="best-sellers">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg mb-space-xl">
              <div className="flex flex-col gap-space-xs">
                <span className="font-label-md text-label-md uppercase text-primary">03 / Collector Editions</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">Best-Selling Boxes &amp; Tins</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                Presented in matte obsidian tins sealed with hand-stamped patina gold wax. Designed for gifting or
                private late-night tastings.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
              <article className="lg:col-span-7 group relative flex flex-col justify-end bg-surface-container rounded-xl overflow-hidden shadow-xl min-h-[460px]">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADroxnyWARuZdj0GVaBR3KdSPpFYPjjQ68K7mT9XVRWM6C2Zlg8bFkiSao-GXOAjlR5cWixSRO8eGcAer_W29wvNCg7I0QY-spZ76gJ8DAoBvxdI_2_Ed9l3KV-O0O1riizwG9DXDMUvYysODSMu5xLTd0KNh2Myyp_vElrFLrb_LQXI_M1QUv_dd6FXnrxRJNEwhdkD1A61_m1MNfH5tjIE3GrGjzr6WqD1nhPbYM')",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/60 to-transparent" />
                <div className="relative z-10 p-space-xl flex flex-col gap-space-md">
                  <div className="flex items-center gap-space-md">
                    <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-label-md text-label-md uppercase">
                      Most Coveted
                    </span>
                    <div className="flex items-center gap-1 text-primary">
                      <span
                        className="material-symbols-outlined text-[16px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                      <span className="font-label-md text-label-md text-on-surface">4.98 (340 Reviews)</span>
                    </div>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface">{featuredProducts[0]?.name || 'Explore the collection'}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                    {featuredProducts[0] ? `Item ID ${featuredProducts[0].itemId} · ${featuredProducts[0].stock} in stock` : 'Live product details appear here when the catalog is available.'}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-sm">
                    <span className="font-price-display text-price-display text-primary">{featuredProducts[0] ? `₹${Number(featuredProducts[0].price).toLocaleString('en-IN')}` : '—'}</span>
                    <button
                      className="inline-flex items-center gap-space-sm bg-primary text-on-primary px-6 py-3 rounded-lg font-label-lg text-label-lg uppercase transition-all duration-300 hover:bg-primary-fixed"
                      disabled={!featuredProducts[0]}
                      onClick={() => featuredProducts[0] && addToCart({ id: featuredProducts[0].itemId, name: featuredProducts[0].name, price: Number(featuredProducts[0].price), variant: 'Atelier Box' }, featuredProducts[0].imgUrl)}
                      type="button"
                    >
                      <span>{featuredProducts[0] && addedId === featuredProducts[0].itemId ? 'Added' : 'Add to Bag'}</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </article>
              <div className="lg:col-span-5 flex flex-col gap-gutter">
                {featuredProducts.slice(1, 3).map((product, index) => (
                  <article
                    key={product.itemId}
                    className="group flex flex-col sm:flex-row bg-surface-container rounded-xl overflow-hidden shadow-md transition-all duration-500 hover:bg-surface-container-high flex-1"
                  >
                    <div className="sm:w-2/5 aspect-square sm:aspect-auto relative overflow-hidden bg-surface-container-lowest">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <ProductImage src={product.imgUrl} alt={product.name} label={product.itemId} className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                    </div>
                    <div className="sm:w-3/5 p-space-lg flex flex-col justify-between gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-label-md text-label-md uppercase text-primary">
                          Item ID · {product.itemId}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">{product.name}</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          Stock: {product.stock}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-price-display text-price-display text-primary">
                          ₹{Number(product.price).toLocaleString('en-IN')}
                        </span>
                        <button
                          className="inline-flex items-center gap-space-xs bg-surface-container-highest text-on-surface px-4 py-2 rounded-lg font-label-md text-label-md uppercase transition-colors duration-300 hover:bg-primary hover:text-on-primary"
                          onClick={() => addToCart({ id: product.itemId, name: product.name, price: Number(product.price), variant: 'Atelier Box' }, product.imgUrl)}
                          type="button"
                        >
                          <span>{addedId === product.itemId ? 'Added' : 'Add'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Toast */}
          <div
            className={`fixed bottom-8 right-8 z-50 pointer-events-none bg-surface-container-high text-on-surface px-6 py-4 rounded-xl shadow-xl flex items-center gap-space-md transition-all duration-300 ${
              toast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span
              className="material-symbols-outlined text-primary text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
            <span className="font-body-md text-body-md">{toast ?? 'Added to your tasting bag.'}</span>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}


