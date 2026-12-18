'use client';

import { useMemo, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import { formatPrice } from '../lib/money';
import { createOrder } from '../lib/api';
import ProductImage from './product-image';

const WHATSAPP_NUMBER = '918089115659';


export default function CheckoutPage() {
  const { items, count, subtotal, updateQty, hydrated } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [orderError, setOrderError] = useState('');
  const [orderId, setOrderId] = useState('');

  const message = useMemo(() => {
    const lines = ['*NOCTURNE & NECTAR - PRIVATE ORDER*', '', '*Selection:*'];
    if (!hydrated || items.length === 0) {
      lines.push('- No items selected');
    } else {
      items.forEach((item) =>
        lines.push(`- ${item.qty}x ${item.name} (${item.variant}) - ${formatPrice(item.price * item.qty)}`)
      );
    }
    lines.push('', `*Total:* ${formatPrice(subtotal)}`, '*Wax-Seal Keepsake:* Included', '', 'Please confirm availability and delivery details.');
    return lines.join('\n');
  }, [items, subtotal, hydrated]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  async function continueToWhatsApp() {
    setSubmitting(true);
    setOrderError('');
    const popup = window.open('about:blank', '_blank');
    try {
      const newOrderId = `ORD-${Date.now()}`;
      await createOrder({
        orderId: newOrderId,
        items: items.map((item) => ({ itemId: item.id, quantity: item.qty, price: item.price })),
      });
      setOrderId(newOrderId);
      const url = new URL(whatsappUrl);
      url.searchParams.set('text', `${message}\n*Order reference:* ${newOrderId}`);
      if (popup) popup.location.href = url.toString();
      else window.location.href = url.toString();
    } catch (error) {
      popup?.close();
      setOrderError(error instanceof Error ? error.message : 'Could not create your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin py-space-xl lg:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg pb-space-xl">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center gap-space-md">
                  <span className="font-label-md text-label-md uppercase text-primary">Atelier Concierge</span>
                  <span className="w-8 h-px bg-outline-variant" />
                  <span className="font-label-md text-label-md uppercase text-on-surface-variant">Direct Dispatch</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">Private Tasting Reservation</h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                No forms to fill. Your tasting bag and total are sent straight to our concierge on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
              <div className="lg:col-span-7 flex flex-col gap-space-xl">
                <div className="bg-surface-container-low rounded-xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
                  <div className="flex items-center justify-between mb-space-xl">
                    <div className="flex items-center gap-space-md">
                      <span className="font-label-lg text-label-lg text-primary">01 /</span>
                      <h3 className="font-headline-md text-headline-md text-on-surface">Connect Directly</h3>
                    </div>
                    <span className="material-symbols-outlined text-primary text-[22px]">chat</span>
                  </div>
                  <p className="font-body-lg text-body-lg text-on-surface-variant">
                    Review your bag on the right, then tap the WhatsApp button. Your order details are already included
                    in the message, so there is nothing to type.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md pt-space-xl">
                    <div className="bg-surface-container p-space-lg rounded-lg flex flex-col gap-space-xs">
                      <span className="material-symbols-outlined text-primary text-[20px]">shopping_bag</span>
                      <span className="font-title-md text-title-md text-on-surface">Bag ready</span>
                      <span className="font-body-md text-body-md text-on-surface-variant">Items and quantities are attached.</span>
                    </div>
                    <div className="bg-surface-container p-space-lg rounded-lg flex flex-col gap-space-xs">
                      <span className="material-symbols-outlined text-primary text-[20px]">payments</span>
                      <span className="font-title-md text-title-md text-on-surface">Total clear</span>
                      <span className="font-body-md text-body-md text-on-surface-variant">Your total is prefilled in INR.</span>
                    </div>
                    <div className="bg-surface-container p-space-lg rounded-lg flex flex-col gap-space-xs">
                      <span className="material-symbols-outlined text-primary text-[20px]">verified</span>
                      <span className="font-title-md text-title-md text-on-surface">Concierge confirms</span>
                      <span className="font-body-md text-body-md text-on-surface-variant">We reply with availability and delivery.</span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
                  <div className="flex items-center gap-space-md">
                    <span className="material-symbols-outlined text-primary text-[24px]">local_shipping</span>
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">Chilled Velvet Courier</span>
                      <span className="font-body-md text-body-md text-on-surface-variant">
                        Same-day evening dispatch for orders confirmed before 17:00 IST
                      </span>
                    </div>
                  </div>
                  <span className="font-label-lg text-label-lg uppercase text-primary shrink-0">Complimentary</span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-space-xl">
                <div className="bg-surface-container rounded-xl p-space-lg lg:p-space-xl shadow-xl flex flex-col gap-space-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-md">
                      <span className="font-label-lg text-label-lg text-primary">02 /</span>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Order Summary</h3>
                    </div>
                    <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                      {count} Artisanal {count === 1 ? 'Box' : 'Boxes'}
                    </span>
                  </div>

                  <div className="flex flex-col gap-space-md">
                    {items.map((item) => (
                      <div
                        className="bg-surface-container-low rounded-lg p-space-md flex items-center gap-space-md"
                        key={item.id}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <ProductImage
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover bg-surface-container-lowest shrink-0"
                          src={item.image}
                          label={item.id}
                        />
                        <div className="flex-1 min-w-0">
                          <span className="font-label-md text-label-md uppercase text-on-surface-variant block">
                            {item.variant}
                          </span>
                          <h4 className="font-title-md text-title-md text-on-surface truncate">{item.name}</h4>
                          <span className="font-body-md text-body-md text-primary">{formatPrice(item.price)}</span>
                        </div>
                        <div className="flex items-center gap-space-xs bg-surface-container-lowest rounded-lg p-1 shrink-0">
                          <button
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container-high rounded transition-colors"
                            onClick={() => item.qty > 1 && updateQty(item.id, -1)}
                            type="button"
                          >
                            âˆ’
                          </button>
                          <span className="font-label-lg text-label-lg text-on-surface w-6 text-center">{item.qty}</span>
                          <button
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-primary hover:bg-surface-container-high rounded transition-colors"
                            onClick={() => updateQty(item.id, 1)}
                            type="button"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                    {hydrated && items.length === 0 && (
                      <div className="bg-surface-container-low rounded-lg p-space-md text-center text-on-surface-variant">
                        Your tasting bag is empty. Add a creation before sending your order.
                      </div>
                    )}
                  </div>

                  <div className="bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-body-md text-on-surface-variant">Subtotal</span>
                      <span className="font-body-lg text-body-lg text-on-surface">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-body-md text-body-md text-on-surface-variant">Chilled Velvet Courier</span>
                      <span className="font-label-md text-label-md uppercase text-primary">Complimentary</span>
                    </div>
                    <div className="h-px bg-outline-variant/40 my-space-xs" />
                    <div className="flex items-center justify-between">
                      <span className="font-title-md text-title-md text-on-surface">Total Indulgence</span>
                      <span className="font-price-display text-price-display text-primary">{formatPrice(subtotal)}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-surface-container-high rounded-xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden flex flex-col gap-space-lg">
                  <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                  <div className="flex items-center gap-space-md">
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[22px]">chat</span>
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">Connect &amp; Order via WhatsApp</h3>
                      <span className="font-label-md text-label-md uppercase text-primary">
                        Direct Concierge: +91 8089115659
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-space-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md uppercase text-on-surface-variant">Message Preview</span>
                      <span className="font-label-md text-label-md text-primary flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-primary inline-block animate-pulse" />
                        Synced
                      </span>
                    </div>
                    <div className="bg-surface-container-lowest rounded-lg p-space-md font-body-md text-body-md text-on-surface-variant whitespace-pre-wrap leading-relaxed">
                      {message}
                    </div>
                  </div>

                  {hydrated && items.length > 0 ? (
                    <>
                    {orderError && <p role="alert" className="text-sm text-rose-300">{orderError}</p>}
                    {orderId && <p role="status" className="text-sm text-emerald-300">Order {orderId} was saved. Your WhatsApp message is ready.</p>}
                    <button
                      className="w-full py-4 px-space-lg rounded-lg bg-primary hover:bg-primary-fixed text-on-primary font-label-lg text-label-lg uppercase tracking-widest flex items-center justify-center gap-space-sm shadow-lg transition-all duration-300 disabled:opacity-70"
                      onClick={continueToWhatsApp}
                      disabled={submitting}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">send</span>
                      <span>{submitting ? 'Saving order…' : 'Chat on WhatsApp (8089115659)'}</span>
                    </button>
                    </>
                  ) : (
                    <button
                      className="w-full py-4 px-space-lg rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-widest flex items-center justify-center gap-space-sm shadow-lg opacity-50 cursor-not-allowed"
                      disabled
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">send</span>
                      <span>Chat on WhatsApp (8089115659)</span>
                    </button>
                  )}

                  <p className="font-body-md text-body-md text-outline text-center">
                    No forms, no payment here. Our concierge confirms your batch and shares a private payment link in chat.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}


