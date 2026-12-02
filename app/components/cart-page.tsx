'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';

const SHIPPING_FEE = 12;
const WHATSAPP_NUMBER = '918089115659';
const money = (value: number) =>
  `$${value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;

export default function CartPage() {
  const { items, count, subtotal, updateQty, removeItem, hydrated } = useCart();
  const [promo, setPromo] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [feedback, setFeedback] = useState('');

  const shipping = subtotal >= 120 ? 0 : SHIPPING_FEE;
  const discount = subtotal * discountRate;
  const total = Math.max(0, subtotal - discount + shipping);
  const boxesLabel = useMemo(
    () => `${count} Artisanal ${count === 1 ? 'Box' : 'Boxes'} Reserved`,
    [count]
  );

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (code === 'NOCTURNE15') {
      setDiscountRate(0.15);
      setFeedback('Privilege code NOCTURNE15 applied (15% off).');
    } else if (code === '') {
      setDiscountRate(0);
      setFeedback('Please enter a privilege code.');
    } else {
      setDiscountRate(0);
      setFeedback('Code not recognized. Try NOCTURNE15.');
    }
  };

  const openWhatsApp = () => {
    if (!items.length) return;
    const lines = items.map(
      (item) => `• ${item.qty}x ${item.name} (${item.variant}) — ${money(item.price * item.qty)}`
    );
    const message = [
      '*NOCTURNE & NECTAR — PRIVATE ORDER*',
      '',
      'I would like to reserve the following from my Cookie Bag:',
      '',
      ...lines,
      '',
      `Subtotal: ${money(subtotal)}`,
      `Shipping: ${shipping === 0 ? 'Complimentary' : money(shipping)}`,
      ...(discountRate > 0 ? [`Privilege Discount (15%): -${money(discount)}`] : []),
      `Total: ${money(total)}`,
      '',
      'Please confirm availability and delivery details.',
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="max-w-7xl mx-auto w-full px-margin-mobile lg:px-margin py-space-xl lg:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md pb-space-xl">
              <div className="flex flex-col gap-space-sm">
                <span className="font-label-md text-label-md uppercase text-primary">
                  Atelier Selection • Batch No. 09
                </span>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">Your Cookie Bag</h1>
              </div>
              <div className="flex items-center gap-space-md text-on-surface-variant">
                <span className="font-body-md text-body-md">{hydrated ? boxesLabel : '0 Artisanal Boxes Reserved'}</span>
                <span className="text-outline-variant">•</span>
                <Link
                  className="font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-primary transition-colors duration-300"
                  href="/shop"
                >
                  Continue Exploring
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
              <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-space-lg">
                {items.map((item) => (
                  <article
                    className="bg-surface-container p-space-md lg:p-space-lg rounded-lg shadow-md flex flex-col sm:flex-row gap-space-lg items-start sm:items-center transition-all duration-300 hover:bg-surface-container-high"
                    key={item.id}
                  >
                    <div className="w-full sm:w-32 h-40 sm:h-32 rounded-lg overflow-hidden bg-surface-container-lowest shrink-0">
                      {item.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          src={item.image}
                        />
                      ) : null}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-space-xs w-full">
                      <div className="flex items-start justify-between gap-space-md">
                        <div className="flex flex-col gap-space-xs min-w-0">
                          <span className="font-label-md text-label-md uppercase text-outline">
                            Single-Origin Ecuador
                          </span>
                          <h2 className="font-headline-sm text-headline-sm text-on-surface truncate">{item.name}</h2>
                          <p className="font-body-md text-body-md text-on-surface-variant">{item.variant}</p>
                        </div>
                        <button
                          aria-label={`Remove ${item.name}`}
                          className="text-on-surface-variant hover:text-error transition-colors duration-300 p-1"
                          onClick={() => removeItem(item.id)}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-[20px]">close</span>
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-space-md pt-space-md">
                        <div className="inline-flex items-center bg-surface-container-lowest rounded-lg p-1 shadow-sm">
                          <button
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center rounded text-primary hover:bg-surface-container-high transition-colors duration-200 font-title-md text-title-md"
                            onClick={() => item.qty > 1 && updateQty(item.id, -1)}
                            type="button"
                          >
                            −
                          </button>
                          <span className="w-10 text-center font-body-md text-body-md text-on-surface select-none">
                            {item.qty}
                          </span>
                          <button
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center rounded text-primary hover:bg-surface-container-high transition-colors duration-200 font-title-md text-title-md"
                            onClick={() => updateQty(item.id, 1)}
                            type="button"
                          >
                            +
                          </button>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="font-price-display text-price-display text-primary">
                            {money(item.price * item.qty)}
                          </span>
                          <span className="font-label-md text-label-md text-outline">{money(item.price)} / box</span>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}

                {hydrated && items.length === 0 && (
                  <div className="bg-surface-container-low rounded-lg p-space-xl text-center flex flex-col items-center justify-center gap-space-md">
                    <span className="material-symbols-outlined text-[40px] text-outline">shopping_bag</span>
                    <h3 className="font-headline-md text-headline-md text-on-surface">Your Cookie Bag is Empty</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                      Explore our small-batch nocturnal cacao sablés and single-origin shortbreads crafted daily.
                    </p>
                    <Link
                      className="mt-space-sm inline-flex items-center justify-center px-space-xl py-3 bg-primary text-on-primary font-label-lg text-label-lg uppercase rounded-lg hover:bg-primary-fixed transition-colors duration-300"
                      href="/shop"
                    >
                      Explore the Atelier
                    </Link>
                  </div>
                )}
              </div>

              <aside className="lg:col-span-5 xl:col-span-4 bg-surface-container-low rounded-lg p-space-lg lg:p-space-xl shadow-xl flex flex-col gap-space-lg sticky top-28">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-md text-label-md uppercase text-primary">Concierge Summary</span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">Order Summary</h2>
                </div>

                <div className="flex flex-col gap-space-sm">
                  <label className="font-label-md text-label-md uppercase text-on-surface-variant" htmlFor="promo-input">
                    Atelier Privilege Code
                  </label>
                  <div className="flex gap-space-sm">
                    <input
                      className="flex-1 min-w-0 bg-surface-container-lowest text-on-surface placeholder:text-outline px-space-md py-3 rounded-lg font-body-md text-body-md focus:outline-none"
                      id="promo-input"
                      onChange={(e) => setPromo(e.target.value)}
                      placeholder="Enter code (e.g. NOCTURNE15)"
                      type="text"
                      value={promo}
                    />
                    <button
                      className="px-space-lg py-3 bg-surface-container-high text-on-surface hover:bg-surface-bright rounded-lg font-label-lg text-label-lg uppercase transition-colors duration-300 shrink-0"
                      onClick={applyPromo}
                      type="button"
                    >
                      Apply
                    </button>
                  </div>
                  {feedback && <p className="font-body-md text-body-md text-primary">{feedback}</p>}
                </div>

                <div className="flex flex-col gap-space-md py-space-md bg-surface-container rounded-lg p-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-body-md text-body-md text-on-surface-variant">Subtotal</span>
                    <span className="font-body-lg text-body-lg text-on-surface">{money(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body-md text-body-md text-on-surface-variant">Estimated Shipping</span>
                    <span className="font-body-lg text-body-lg text-on-surface">
                      {shipping === 0 ? 'Complimentary' : money(shipping)}
                    </span>
                  </div>
                  {discountRate > 0 && (
                    <div className="flex items-center justify-between text-primary">
                      <span className="font-body-md text-body-md">Privilege Discount (15%)</span>
                      <span className="font-body-lg text-body-lg">-{money(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-space-sm">
                    <span className="font-title-md text-title-md text-on-surface">Total</span>
                    <span className="font-price-display text-price-display text-primary">{money(total)}</span>
                  </div>
                </div>

                <button
                  className={`w-full py-4 px-space-lg bg-primary hover:bg-primary-fixed text-on-primary rounded-lg font-label-lg text-label-lg uppercase flex items-center justify-center gap-space-sm shadow-lg transition-all duration-300 ${
                    items.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                  disabled={items.length === 0}
                  onClick={openWhatsApp}
                  type="button"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                  <span>Proceed to Secure Checkout</span>
                </button>
                <div className="flex items-center justify-center gap-space-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-[16px] text-primary">verified</span>
                  <span className="font-body-md text-body-md">Chilled courier dispatch &amp; wax-sealed packaging</span>
                </div>
              </aside>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
