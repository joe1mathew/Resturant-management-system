'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import WishlistButton from './wishlist-button';

const featured = [
  {
    id: 'noir-sea-salt',
    batch: 'Batch No. 09',
    name: 'Noir Sea Salt',
    note: '72% Venezuelan cacao, smoked Maldon salt, brown butter.',
    price: 8.5,
    variant: 'Single',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjqCoVecI8ZBx0hFM3QnJZEoKBMfZBaiNonwAFwk8m8ZgGzlzpYvkwvE2TbazuNnEYkAhtZbUXCtu02Jq-nhs3X6TyrWX4mVEAn2naXPurFD7zg_SX6WP-xIAEdPb9uGuP32hBJDs6DhW-JCCPMHddPVPfMMRI9CAX23kogxZbBqOJJLfYVTnQDB5SJH9TpRURpI97vdnQtbAhAm3uQtqVoatnDhQEHrf8aQzYTq1g',
    alt: 'Single gourmet dark chocolate sea salt cookie on matte black pedestal, dramatic chiaroscuro lighting, visible flaky sea salt crystals and glossy melted cacao pools.',
  },
  {
    id: 'espresso-praline',
    batch: 'Batch No. 12',
    name: 'Espresso Praline',
    note: 'Roasted Piedmont hazelnuts, Ethiopian espresso, milk chocolate.',
    price: 9,
    variant: 'Single',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuaqhcjhcPlhTgEGPORx16tkfPD9Vq2cXCtBZCxY4KUw20DMGPqcWJ_F0yqV1YbZQKr_H9lNtIUqVlnAh-EFnl-G9bcvF-Z4sklE3W5aOCDpgyRmsz7A2kkW2fJgFBYF_Cz7awXhhjBjF4wicy1DkHxMhq_lKgq7WoIJwGa9V2-Pwvy_x-Pw11fwM6EyTb9WuKaZsR4MkADTrY69CrSzRlVsHNM5xELq4NXU54lmCd',
    alt: 'Artisanal espresso hazelnut praline cookie with caramelized sugar crust and roasted Piedmont hazelnuts on dark slate, moody warm studio lighting.',
  },
  {
    id: 'molten-caramel',
    batch: 'Batch No. 15',
    name: 'Molten Caramel',
    note: 'Burnt-sugar caramel core, Madagascar vanilla bean, dark cacao.',
    price: 9.5,
    variant: 'Single',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAgdy3xad-e_CJZk0zHin6TrLiiwNZZJaN7aQFvwhypZR4cDoIGvxLx9s6G4SiXhU7KO1TLUqbgkmnfEeqZgx9h0X_f_Oxi9X3Ny2TzAm6jZdpkeVAqE-8r05P0Y7fcwaYQW0RSCBS-nB4_6OcYImdRkamo6m4YOKbYxrcWsSaJSLNsb8a15nttMOLmJd-0utCu73eu9tqky_KBBJynBlXHkY7nRaaR7U7NehoRng6Q',
    alt: 'Thick molten salted caramel stuffed cookie with dark chocolate drizzle on obsidian stone, warm amber highlights, luxury patisserie photography.',
  },
  {
    id: 'tahini-noir',
    batch: 'Botanical',
    name: 'Tahini & Noir',
    note: 'Toasted black sesame, almond flour, 70% single-origin chunks.',
    price: 9,
    variant: 'Single',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBoe7-TIanD_u_4wHQsJHbXRYrLoQ5JbKt04_n0f-nfZqbBgp_2pdm_EpsiecNyly7YUit2l042Gfnk3EkDcg0C6k2Jj6dEyTKzHj01fUoWDMF9p1QqxtsigKGR56oGUzvsjLNEgckLWGASVYz1c6quowBMSMCv4omUS7lKlrXU1oxV1EUFm2WxR9dW6b1-e_KG_eidnl-ikuxrMOT0J-IHV2EXbWcGUBONIKXxlIMp',
    alt: 'Vegan gluten-free black sesame and dark chocolate cookie on dark charcoal ceramic, subtle gold dust accent, minimalist editorial lighting.',
  },
];

const categories = [
  {
    tag: 'Signature',
    name: 'Classic Chocolate Chip',
    note: 'Cultured brown butter & 64% Madagascar chunks',
    offset: '',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2H81D7uFfoCfzgZuWA1cZ4QPs_10uY2h_BWEy7tFGbHNOV50UoD2tw6fvMTkshPWmcPMmeYhMziXAy047u6yiRngTTrYBsN6krsPIKYNqKc-fJJVkIxef_m40KLW9U7k2W43BGyIaGQ2D0hQyVJSfKu_38iwLM-tuKbXagATL3OGAHWZpMUNmpqUF_Qu_miVAQwxR1FL3tO-jhwI2-OpstwAiw5yrEyQBMHoSSERu',
    alt: 'Artisanal classic chocolate chip cookie broken in half on dark charcoal ceramic, revealing gooey caramelized brown butter dough and large pools of melted dark chocolate chunks, warm golden rim lighting, luxury food photography.',
  },
  {
    tag: 'Intense',
    name: 'Double Dark Cacao',
    note: '85% Peruvian noir & roasted cacao nibs',
    offset: 'lg:mt-8',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDxaFVHqET7wtT6AKAx6fmAh0kmtVpqFvn-h5Z9or48Q2l1Lquly6VQ4IPIhm5BmOC2p8Vt7ia13fh1vcojfWp8azvugP0OpPgg1Ny3nmjiZyLRsT5viWP-1K9318z9mjdrXjNwu6tFlboh49xNLRW_CGmUX4r2wG86FejmAocJLsixjLxRVD4A8Lj7gaAdDdNxBnO8ba2mTodANAPU1tLT-LnStzyJDNHzq57BZgxW',
    alt: 'Deep obsidian double dark cacao cookie dusted with black cocoa powder and gold leaf fleck on dark matte stone, dramatic low-key chiaroscuro lighting, rich velvety texture, high-fashion editorial confectionery.',
  },
  {
    tag: 'Indulgent',
    name: 'Stuffed Molten',
    note: 'Liquid salted caramel & Piedmont hazelnut cores',
    offset: '',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDHUdC-lNjYuCHItW5ZfP8aCvtufJsNv6-SUrHdIo1J6lZGjyiWHXOWM5MJVO2fvu6UeWD-xTrvlH2CAKjvIEXu13wI2LcYxd910JiRw6PTbODA5gl6aUpzsdyQhcDWZXXbxFug0PhcpMDpBuzR1r5ckXzdl8k-NqkKeM2PsKPhHMnZUBEC7jhAxrAwWyORG2aDJnun8El67IPVMbhtDAgXkzd_3s_WosbJZi2_BJKa',
    alt: 'Thick gourmet stuffed cookie sliced open to reveal a flowing molten hazelnut praline and dark chocolate ganache core, resting on dark slate, moody warm studio lighting, ultra-luxurious texture.',
  },
  {
    tag: 'Botanical',
    name: 'Gluten-Free & Vegan',
    note: 'Stone-ground almond flour & cold-pressed olive oil',
    offset: 'lg:mt-8',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuuW2tiZiBqBIHR6ELldnM8MibcFZmIe53f9oUJ-pkRAy5zolu1tdgjdWFKHVyIu1lZH1uYd5F6sNz4alzqTR7evvHXVgxJjXMwtgLTFxUkoyJ-GbE-8UJNqDPRUp9Qsa3ZGgv2D_5aUSFy5X9u_OHjPTtnv81BpmKclM0LXJ5bnbr1NXeCJTY4o_zXeQh5ouMLBqzKedOWyNFFYf2UN-Ifcn8NUusdVcbzQ1VUpC6',
    alt: 'Artisanal gluten-free and vegan almond tahini dark chocolate cookie with toasted sesame seeds and flaky sea salt on dark obsidian surface, soft directional lighting, minimalist luxury aesthetic.',
  },
];

const tins = [
  { id: 'midnight-reserve-box', name: 'Midnight Reserve Box', price: 48, variant: '6-Piece Coffret' },
  { id: 'botanical-cacao-tin', name: 'Botanical Cacao Tin', price: 62, variant: '8-Piece Tin' },
];

export default function HomePage() {
  const { addItem } = useCart();
  const [toast, setToast] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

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
                    <span className="text-outline">•</span>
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
              {categories.map((category) => (
                <Link
                  key={category.name}
                  className={`group relative flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-md transition-all duration-500 hover:bg-surface-container-high ${category.offset}`}
                  href="/shop"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container-lowest">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={category.alt}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      src={category.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-space-lg flex flex-col gap-space-xs -mt-10 relative z-10">
                    <span className="font-label-md text-label-md uppercase text-primary">{category.tag}</span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors duration-300">
                      {category.name}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant">{category.note}</p>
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
                {featured.map((product) => (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-surface-container rounded-xl p-space-md shadow-md transition-all duration-500 hover:bg-surface-container-high"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-container-lowest mb-space-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={product.alt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        src={product.image}
                      />
                      <WishlistButton className="absolute right-3 top-3 z-10" product={{ id: product.id, name: product.name, price: product.price, image: product.image, description: product.note, variant: product.variant }} />
                    </div>
                    <div className="flex flex-col flex-1 justify-between gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                          {product.batch}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">
                          <Link className="hover:text-primary transition-colors duration-300" href="/product">
                            {product.name}
                          </Link>
                        </h3>
                        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">{product.note}</p>
                      </div>
                      <div className="flex items-center justify-between pt-space-sm">
                        <span className="font-price-display text-price-display text-primary">
                          ${product.price.toFixed(2)}
                        </span>
                        <button
                          className="inline-flex items-center gap-space-xs bg-primary text-on-primary px-4 py-2.5 rounded-lg font-label-md text-label-md uppercase transition-all duration-300 hover:bg-primary-fixed opacity-90"
                          onClick={() => addToCart(product, product.image)}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {addedId === product.id ? 'check' : 'add_shopping_cart'}
                          </span>
                          <span>{addedId === product.id ? 'Added' : 'Add to Cart'}</span>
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
                  <h3 className="font-headline-md text-headline-md text-on-surface">The Nocturne Tasting Tin (12-Piece)</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                    Our flagship assortment featuring three of each signature expression: Noir Sea Salt, Espresso
                    Praline, Molten Caramel, and Tahini &amp; Noir.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-sm">
                    <span className="font-price-display text-price-display text-primary">$88.00</span>
                    <button
                      className="inline-flex items-center gap-space-sm bg-primary text-on-primary px-6 py-3 rounded-lg font-label-lg text-label-lg uppercase transition-all duration-300 hover:bg-primary-fixed"
                      onClick={() =>
                        addToCart(
                          { id: 'nocturne-tasting-tin', name: 'The Nocturne Tasting Tin', price: 88, variant: '12-Piece' },
                          'https://lh3.googleusercontent.com/aida-public/AB6AXuADroxnyWARuZdj0GVaBR3KdSPpFYPjjQ68K7mT9XVRWM6C2Zlg8bFkiSao-GXOAjlR5cWixSRO8eGcAer_W29wvNCg7I0QY-spZ76gJ8DAoBvxdI_2_Ed9l3KV-O0O1riizwG9DXDMUvYysODSMu5xLTd0KNh2Myyp_vElrFLrb_LQXI_M1QUv_dd6FXnrxRJNEwhdkD1A61_m1MNfH5tjIE3GrGjzr6WqD1nhPbYM'
                        )
                      }
                      type="button"
                    >
                      <span>{addedId === 'nocturne-tasting-tin' ? 'Reserved' : 'Reserve Tin'}</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                  </div>
                </div>
              </article>
              <div className="lg:col-span-5 flex flex-col gap-gutter">
                {tins.map((tin, index) => (
                  <article
                    key={tin.id}
                    className="group flex flex-col sm:flex-row bg-surface-container rounded-xl overflow-hidden shadow-md transition-all duration-500 hover:bg-surface-container-high flex-1"
                  >
                    <div className="sm:w-2/5 aspect-square sm:aspect-auto relative overflow-hidden bg-surface-container-lowest">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={index === 0 ? 'Sleek charcoal six-piece cookie gift box' : 'Artisanal botanical vegan cookie gift tin'}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        src={
                          index === 0
                            ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuA83hGO-EslO4z5oYGOrjUBTzo5MhZxnuMLsiqIER1RIs5dj3qEfhecAx_Z0EF_ktvJ6dKreU17eA8o_dMmpvb09SAcHOpZRIDML6fLNLi1i1EfhgdnwfzZsCKu-V5dgtP7t9tOYoedX0pFj40exWMtVj1LTJ4fqZLOgGlvPEULS7d4VnX3B3LF1K0_JRQ2U4rhSMjAEy1GT6L96Rd2VmMft6CLpck2jjmQfls5h4ad'
                            : 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4Ukl9Vgw5MOQrvV1_vuUKfDZ98XaoscPv1B9K4POSpPKE9wAa6RvUJsObP01OVbMmsU9y9--vPPZOFM1gbBAsSuW_KWCZXUqAe-gop3S3ZJMXRLs_NPdfx_qMnvaREnWutrdJzK6HCUcWUgKCMS-1Sty6FEP-5wE-nfsmFCWDTnkJE_aB_jA__AcWpyxTRcY4gZHq3dlaDoMncQEIB_duzJiE-1aLgqPupJsmj4li'
                        }
                      />
                    </div>
                    <div className="sm:w-3/5 p-space-lg flex flex-col justify-between gap-space-md">
                      <div className="flex flex-col gap-space-xs">
                        <span className="font-label-md text-label-md uppercase text-primary">
                          {index === 0 ? '6-Piece Coffret' : '8-Piece Tin'}
                        </span>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">{tin.name}</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          {index === 0
                            ? 'Six molten-core cookies curated for intimate evening pairings.'
                            : '100% plant-based & gluten-free single-origin selection.'}
                        </p>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-price-display text-price-display text-primary">
                          ${tin.price.toFixed(2)}
                        </span>
                        <button
                          className="inline-flex items-center gap-space-xs bg-surface-container-highest text-on-surface px-4 py-2 rounded-lg font-label-md text-label-md uppercase transition-colors duration-300 hover:bg-primary hover:text-on-primary"
                          onClick={() => addToCart(tin)}
                          type="button"
                        >
                          <span>{addedId === tin.id ? 'Added' : 'Add'}</span>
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
