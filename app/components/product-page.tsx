'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';

const gallery = [
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCldAJK81kjkz4yYR57pU-oTwbGP_AOGeZ2EV6BPklsNrYwBG_FcK9dis-ex5AAfe--j8tYx1BO6fhq7GO1N1pktlDA9kgBSdZqx-OX_zAYW8mLGO_wPMmeSa2PjVOqF2mFlPL_UrVoqABvuQs_tt45nssTtuDUEJ5S51sge75RHbUmT5ufIPuriGVJiyrWCFPOmRgAQcveqrxxbRK3mJ9G7QEXCjrlOsPwWGIli9Zs',
    alt: 'Macro editorial photograph of a freshly baked Midnight Belgian Chocolate Chunk Cookie on matte black slate.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgkxDZAP03mkVAcRuGbxkNb0ovFkLZXLWaviJNMiDCmE9tQ8x1IJO4_LAHhbAaPES9ROgq64FlMOqbNxmizMCY1Z7cVGYlNKGHanYbx6V5UJH_5iVa_kBhXRXSxJKIBFbAIasdwQfq1WrSXxAD1r1zpI7n1jtad_wH0H-Q2-F-TMot2QOn5amTvupKlm3sDBThNgvXyokzK74Tyh7TJj15TxlMXyxS5FdbN2hz6zJo',
    alt: 'Close-up top-down shot of a chocolate chunk cookie showing caramelized edges on dark obsidian stone.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4MFEGUkDDQqwTjiWkdK2Yh2lbrJpkG5aNePP12A8QNfWzXuhAEdRz1laW9RmuTPxL7LjMDd1ltRvmg0TaWvgODw9SybzSE8DuyLqlVawwiGLThosDaocng3JTsbCCV_C1ZN9cBE_gTUOQUCxaxJf9mhs5GYasQckst1ep7y4slFIo3vwB-MxLU9nmPh6XTml3u2TD_Kv0onG5sKO7VBMl7fMCBClk7Np-uO-C4Wsu',
    alt: 'Artisanal chocolate cookie broken in half revealing a gooey molten Belgian dark chocolate center.',
  },
  {
    src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt9UMI2r5NcJDW7AWzf0RXzofjDeXDG36Xb-fFn1dMq1-eU3vnDHilkLrgxnlvmh5ZIKr4fTzXH1g838-dWKjW20Q3Wu9gXBmddZdKt4GMvi1cXf-_Yx9CIMDl39BLU4SejeUviYYKlUxQpnHv-NIBkd9vLnKwdJN_YH_Ux18nidf0fz9E_R7DTGdcyqAsk4C6fJlpOyO3XyE3Osd53yvw7uOiOyHOGrTyJDRpzU90',
    alt: 'Luxury matte black gift box of six chocolate chunk cookies tied with a gold satin ribbon and wax seal.',
  },
];

const sizes = [
  { label: 'Single', priceLabel: '$6.50', unit: '/ Single', value: 6.5 },
  { label: 'Box of 6', priceLabel: '$36.00', unit: '/ Box of 6', value: 36 },
  { label: 'Gift Tin of 12', priceLabel: '$68.00', unit: '/ Gift Tin of 12', value: 68 },
];

const bakes = ['Soft-Baked', 'Crisp Edge'];

type Tab = 'ingredients' | 'allergens' | 'reviews';

export default function ProductPage() {
  const { addItem } = useCart();
  const router = useRouter();
  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState(sizes[1]);
  const [bake, setBake] = useState(bakes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<Tab>('ingredients');

  const handleAdd = () => {
    addItem(
      {
        id: `midnight-belgian-${size.label}-${bake}`.toLowerCase().replace(/\s+/g, '-'),
        name: 'Midnight Belgian Chocolate Chunk Cookie',
        variant: `${size.label} · ${bake}`,
        price: size.value,
        image: gallery[0].src,
      },
      quantity
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const buyNow = () => {
    handleAdd();
    setTimeout(() => router.push('/cart'), 400);
  };

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin py-space-xl lg:py-16">
            <div className="flex items-center gap-space-sm mb-space-xl text-on-surface-variant font-label-md text-label-md uppercase">
              <Link className="hover:text-primary transition-colors" href="/">
                Atelier
              </Link>
              <span>/</span>
              <Link className="hover:text-primary transition-colors" href="/shop">
                Signature Confections
              </Link>
              <span>/</span>
              <span className="text-primary">Midnight Belgian Chocolate Chunk</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl lg:gap-16 items-start">
              <div className="lg:col-span-7 flex flex-col gap-space-md relative">
                <div className="hidden xl:flex items-center gap-space-sm absolute -left-10 top-6 [writing-mode:vertical-rl] rotate-180 text-outline font-label-md text-label-md uppercase tracking-widest select-none">
                  <span>Batch No. 09</span>
                  <span className="text-primary">·</span>
                  <span>72% Cacao</span>
                </div>
                <div className="relative w-full aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden shadow-xl group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={gallery[activeImage].alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={gallery[activeImage].src}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/70 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 left-6 flex items-center gap-space-sm bg-surface-container-lowest/85 backdrop-blur-md px-space-md py-space-xs rounded-full">
                    <span
                      className="material-symbols-outlined text-primary text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                    <span className="font-label-md text-label-md uppercase text-on-surface">
                      Small-Batch Nocturnal Bake
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-space-md">
                  {gallery.map((image, index) => (
                    <button
                      key={image.src}
                      className={`relative aspect-square rounded-lg overflow-hidden shadow-md transition-all duration-300 ${
                        activeImage === index ? 'opacity-100 scale-[1.02] bg-surface-container-high' : 'opacity-60 hover:opacity-100 bg-surface-container'
                      }`}
                      onClick={() => setActiveImage(index)}
                      type="button"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img alt={image.alt} className="w-full h-full object-cover" src={image.src} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-28">
                <div className="flex flex-col gap-space-sm">
                  <span className="font-label-md text-label-md uppercase text-primary">Dark Fantasy · Batch No. 09</span>
                  <h1 className="font-headline-lg text-headline-lg text-on-surface">
                    Midnight Belgian Chocolate Chunk Cookie
                  </h1>
                  <div className="flex items-center gap-space-md pt-space-xs">
                    <div className="flex items-center gap-0.5 text-primary">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          className="material-symbols-outlined text-[18px]"
                          key={i}
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          star
                        </span>
                      ))}
                    </div>
                    <span className="font-body-md text-body-md text-on-surface-variant">4.9 · 142 Tasting Notes</span>
                  </div>
                </div>

                <div className="flex items-baseline gap-space-md bg-surface-container-low px-space-lg py-space-md rounded-lg">
                  <span className="font-price-display text-price-display text-primary">{size.priceLabel}</span>
                  <span className="font-body-md text-body-md text-on-surface-variant">{size.unit}</span>
                </div>

                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Cultured Normandy butter browned to a hazelnut amber, folded with hand-chopped 72% single-origin
                  Belgian couverture, smoked Maldon sea salt, and a whisper of espresso.
                </p>

                <div className="flex flex-col gap-space-lg pt-space-sm">
                  <div className="flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-lg text-label-lg uppercase text-on-surface">Box Size</span>
                      <span className="font-body-md text-body-md text-primary">{size.label}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-space-sm">
                      {sizes.map((option) => (
                        <button
                          className={`py-space-md px-space-sm rounded-lg font-label-lg text-label-lg uppercase transition-all duration-200 ${
                            size.label === option.label
                              ? 'bg-secondary-container text-on-surface shadow-md'
                              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                          }`}
                          key={option.label}
                          onClick={() => setSize(option)}
                          type="button"
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-lg text-label-lg uppercase text-on-surface">Bake Style</span>
                      <span className="font-body-md text-body-md text-primary">{bake}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-space-sm">
                      {bakes.map((option) => (
                        <button
                          className={`py-space-md px-space-md rounded-lg font-label-lg text-label-lg uppercase transition-all duration-200 ${
                            bake === option
                              ? 'bg-secondary-container text-on-surface shadow-md'
                              : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                          }`}
                          key={option}
                          onClick={() => setBake(option)}
                          type="button"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-space-md pt-space-sm">
                  <div className="flex items-center gap-space-md">
                    <div className="flex items-center bg-surface-container rounded-lg px-space-sm py-space-xs h-12">
                      <button
                        aria-label="Decrease quantity"
                        className="w-10 h-10 flex items-center justify-center text-primary hover:text-primary-fixed transition-colors"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]">remove</span>
                      </button>
                      <span className="w-10 text-center font-title-md text-title-md text-on-surface select-none">
                        {quantity}
                      </span>
                      <button
                        aria-label="Increase quantity"
                        className="w-10 h-10 flex items-center justify-center text-primary hover:text-primary-fixed transition-colors"
                        onClick={() => setQuantity((q) => q + 1)}
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[20px]">add</span>
                      </button>
                    </div>
                    <button
                      className="flex-1 h-12 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase flex items-center justify-center gap-space-sm hover:bg-primary-fixed transition-colors duration-300 shadow-lg"
                      onClick={handleAdd}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
                      <span>{added ? 'Added to Bag' : 'Add to Cart'}</span>
                    </button>
                  </div>
                  <button
                    className="w-full h-12 rounded-lg bg-surface-container-high text-on-surface font-label-lg text-label-lg uppercase flex items-center justify-center gap-space-sm hover:bg-surface-bright transition-colors duration-300"
                    onClick={buyNow}
                    type="button"
                  >
                    <span>Buy Now</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-space-sm pt-space-md">
                  {[
                    { icon: 'oven_gen', label: 'Baked to Order' },
                    { icon: 'workspace_premium', label: '72% Couverture' },
                    { icon: 'local_shipping', label: 'Wax-Sealed' },
                  ].map((feature) => (
                    <div
                      className="flex flex-col items-center text-center gap-space-xs bg-surface-container-low p-space-md rounded-lg"
                      key={feature.icon}
                    >
                      <span className="material-symbols-outlined text-primary text-[20px]">{feature.icon}</span>
                      <span className="font-label-md text-label-md uppercase text-on-surface-variant">{feature.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-surface-container-low py-space-xl lg:py-20">
            <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin">
              <div className="flex flex-wrap items-center gap-space-sm mb-space-xl">
                {[
                  { id: 'ingredients' as Tab, label: 'Ingredients & Profile' },
                  { id: 'allergens' as Tab, label: 'Allergens & Care' },
                  { id: 'reviews' as Tab, label: 'Customer Reviews (142)' },
                ].map((item) => (
                  <button
                    className={`px-space-lg py-space-md rounded-lg font-label-lg text-label-lg uppercase transition-all duration-200 ${
                      tab === item.id
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {tab === 'ingredients' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
                  <div className="lg:col-span-7 flex flex-col gap-space-lg">
                    <h2 className="font-headline-md text-headline-md text-on-surface">Single-Origin Provenance</h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      Every batch is rested for 36 hours in temperature-controlled obsidian chambers before baking,
                      allowing the browned Normandy butter and dark Belgian couverture to marry into a deep,
                      caramel-rich crumb.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                      {[
                        {
                          label: 'Primary Cacao',
                          title: '72% Belgian Dark Couverture',
                          note: 'Hand-chopped into irregular shards for molten pockets.',
                        },
                        {
                          label: 'Dairy & Grain',
                          title: 'Cultured Normandy Butter',
                          note: 'Slow-browned with unbleached stone-ground pastry flour.',
                        },
                        {
                          label: 'Finishing Note',
                          title: 'Smoked Maldon Sea Salt',
                          note: 'Flaked pyramidal crystals applied fresh from the hearth.',
                        },
                        {
                          label: 'Aromatics',
                          title: 'Madagascar Bourbon Vanilla',
                          note: 'Whole scraped pods paired with dark-roast espresso.',
                        },
                      ].map((item) => (
                        <div className="bg-surface-container p-space-lg rounded-lg" key={item.label}>
                          <span className="font-label-md text-label-md uppercase text-primary">{item.label}</span>
                          <p className="font-title-md text-title-md text-on-surface mt-space-xs">{item.title}</p>
                          <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">{item.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 bg-surface-container p-space-xl rounded-xl flex flex-col gap-space-lg">
                    <div className="flex items-center justify-between">
                      <span className="font-label-lg text-label-lg uppercase text-on-surface">Tasting Architecture</span>
                      <span className="font-label-md text-label-md uppercase text-primary">Sensory Index</span>
                    </div>
                    <div className="flex flex-col gap-space-md">
                      {[
                        { label: 'Cacao Intensity', value: 92 },
                        { label: 'Sweetness Balance', value: 64 },
                        { label: 'Saline Contrast', value: 78 },
                        { label: 'Butter Richness', value: 88 },
                      ].map((meter) => (
                        <div className="flex flex-col gap-space-xs" key={meter.label}>
                          <div className="flex justify-between font-body-md text-body-md">
                            <span className="text-on-surface">{meter.label}</span>
                            <span className="text-primary">{meter.value}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${meter.value}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'allergens' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-xl">
                  <div className="bg-surface-container p-space-xl rounded-xl flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-primary">
                      <span className="material-symbols-outlined text-[24px]">warning</span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Allergen Declaration</h3>
                    </div>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      Contains <strong className="text-on-surface font-medium">Wheat (Gluten)</strong>,{' '}
                      <strong className="text-on-surface font-medium">Milk (Cultured Butter)</strong>,{' '}
                      <strong className="text-on-surface font-medium">Eggs</strong>, and{' '}
                      <strong className="text-on-surface font-medium">Soy Lecithin</strong> (present in Belgian
                      couverture).
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Crafted in our nocturnal atelier where hazelnuts, pistachios, almonds, and pecans are also
                      processed.
                    </p>
                  </div>
                  <div className="bg-surface-container p-space-xl rounded-xl flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-primary">
                      <span className="material-symbols-outlined text-[24px]">schedule</span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Storage &amp; Reheating</h3>
                    </div>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      Enjoy within 5 days at room temperature in the sealed keepsake tin. For a molten hearth-fresh
                      experience, warm at 325°F (165°C) for 3 minutes before serving.
                    </p>
                  </div>
                </div>
              )}

              {tab === 'reviews' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
                  {[
                    {
                      quote:
                        'The browned butter and 72% Belgian chunks create an almost savory depth. Three minutes in the oven makes it transcendent.',
                      author: 'Julian V.',
                      variant: 'Box of 6 · Soft-Baked',
                    },
                    {
                      quote:
                        'Sent the Gift Tin of 12 to a client in Manhattan. The wax-sealed presentation alone felt like opening a fine timepiece.',
                      author: 'Elena M.',
                      variant: 'Gift Tin · Crisp Edge',
                    },
                    {
                      quote:
                        'Not overly sweet—just pure, velvety dark cacao and flaky sea salt. Pairs effortlessly with a late-night espresso.',
                      author: 'Marcus D.',
                      variant: 'Box of 6 · Soft-Baked',
                    },
                  ].map((review) => (
                    <div
                      className="bg-surface-container p-space-xl rounded-xl flex flex-col justify-between gap-space-lg"
                      key={review.author}
                    >
                      <div className="flex flex-col gap-space-md">
                        <div className="flex items-center gap-0.5 text-primary">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              className="material-symbols-outlined text-[16px]"
                              key={i}
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              star
                            </span>
                          ))}
                        </div>
                        <p className="font-body-lg text-body-lg text-on-surface">&ldquo;{review.quote}&rdquo;</p>
                      </div>
                      <div className="flex items-center justify-between pt-space-md">
                        <span className="font-label-lg text-label-lg uppercase text-on-surface">{review.author}</span>
                        <span className="font-label-md text-label-md uppercase text-primary">{review.variant}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
