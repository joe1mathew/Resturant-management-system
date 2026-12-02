'use client';

import { useState } from 'react';
import Footer from './footer';
import Header from './header';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="flex items-center gap-space-md">
                  <span className="font-label-md text-label-md uppercase text-primary">Atelier Concierge</span>
                  <span className="w-8 h-[1px] bg-outline-variant" />
                  <span className="font-label-md text-label-md uppercase text-on-surface-variant">Private Inquiries</span>
                </div>
                <h1 className="font-display-lg text-display-lg text-on-surface">Get in Touch</h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  Whether curating a bespoke tasting box, arranging private event commissions, or inquiring about our
                  single-origin cacao batches, our atelier concierge is at your service.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <div className="bg-surface-container-low px-space-lg py-space-md rounded-lg shadow-md flex items-center gap-space-md">
                  <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md uppercase text-on-surface-variant">Response Cadence</span>
                    <span className="font-body-md text-body-md text-on-surface">Within 4 Atelier Hours</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin pb-24 lg:pb-32">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-space-lg">
                <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md uppercase text-primary">Direct Channels</span>
                    <span className="font-label-md text-label-md text-on-surface-variant">01 — 03</span>
                  </div>

                  <a
                    className="group bg-surface-container hover:bg-surface-container-high transition-colors duration-300 rounded-lg p-space-md flex items-center justify-between gap-space-md"
                    href="tel:8089115659"
                  >
                    <div className="flex items-center gap-space-md min-w-0">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">call</span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label-md text-label-md uppercase text-on-surface-variant">
                          Phone / WhatsApp
                        </span>
                        <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300 truncate">
                          8089115659
                        </span>
                      </div>
                    </div>
                    <button
                      aria-label="Copy phone number"
                      className="text-on-surface-variant hover:text-primary transition-colors duration-300 p-space-xs shrink-0"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        copy('8089115659');
                      }}
                      type="button"
                    >
                      <span className={`material-symbols-outlined text-[18px] ${copied === '8089115659' ? 'text-primary' : ''}`}>
                        {copied === '8089115659' ? 'check' : 'content_copy'}
                      </span>
                    </button>
                  </a>

                  <a
                    className="group bg-surface-container hover:bg-surface-container-high transition-colors duration-300 rounded-lg p-space-md flex items-center justify-between gap-space-md"
                    href="https://instagram.com/jo_e1"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <div className="flex items-center gap-space-md min-w-0">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label-md text-label-md uppercase text-on-surface-variant">Instagram</span>
                        <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300 truncate">
                          @jo_e1
                        </span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:text-primary transition-colors duration-300 shrink-0">
                      arrow_outward
                    </span>
                  </a>

                  <a
                    className="group bg-surface-container hover:bg-surface-container-high transition-colors duration-300 rounded-lg p-space-md flex items-center justify-between gap-space-md"
                    href="mailto:joelmathew110@gmail.com"
                  >
                    <div className="flex items-center gap-space-md min-w-0">
                      <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-primary shrink-0">
                        <span className="material-symbols-outlined text-[20px]">mail</span>
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="font-label-md text-label-md uppercase text-on-surface-variant">Email</span>
                        <span className="font-title-md text-title-md text-on-surface group-hover:text-primary transition-colors duration-300 truncate">
                          joelmathew110@gmail.com
                        </span>
                      </div>
                    </div>
                    <button
                      aria-label="Copy email address"
                      className="text-on-surface-variant hover:text-primary transition-colors duration-300 p-space-xs shrink-0"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        copy('joelmathew110@gmail.com');
                      }}
                      type="button"
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          copied === 'joelmathew110@gmail.com' ? 'text-primary' : ''
                        }`}
                      >
                        {copied === 'joelmathew110@gmail.com' ? 'check' : 'content_copy'}
                      </span>
                    </button>
                  </a>
                </div>

                <div className="bg-surface-container-low rounded-xl p-space-lg shadow-xl flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md uppercase text-primary">Bakery &amp; Tasting Hours</span>
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <div className="flex flex-col gap-space-sm">
                    {[
                      { day: 'Tuesday — Friday', time: '10:00 AM — 8:00 PM' },
                      { day: 'Saturday — Sunday', time: '11:00 AM — 9:00 PM' },
                      { day: 'Monday', time: 'Atelier Closed (Roasting)' },
                    ].map((row) => (
                      <div className="flex items-center justify-between py-space-xs" key={row.day}>
                        <span className="font-body-md text-body-md text-on-surface-variant">{row.day}</span>
                        <span
                          className={`font-body-md text-body-md ${
                            row.day === 'Monday' ? 'text-tertiary' : 'text-on-surface'
                          }`}
                        >
                          {row.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden shadow-xl h-56">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Atmospheric chiaroscuro photograph of an artisanal dark chocolate biscuit atelier counter."
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmxdTdNw5bOvBdsO-rXczlFNANGHGgSExjnGZf9Pg1weu6r6IvDITeG88KfeRMQngxos89Bl1s6mEDZuo_Wi_x5JTqGU-sZU-NlMTDD6B4yXGlZq3d0BBunPG0nq5MV9c5YQ4o89LTH5l-ibaW-iAKTAfrj1V5YUGW0-zL0g5ktJif_ggFkGn3ZZtqARdiwZbsWFFzKxnTDuBAouTipd-eXRbtXkT9BUB9jRCKGcKH"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/30 to-transparent flex flex-col justify-end p-space-lg">
                    <span className="font-label-md text-label-md uppercase text-primary">By Appointment</span>
                    <span className="font-headline-sm text-headline-sm text-on-surface">Private Tasting Salon</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-surface-container-low rounded-xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden">
                  <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
                  <div className="flex flex-col gap-space-xs mb-space-xl relative">
                    <span className="font-label-md text-label-md uppercase text-primary">Commission &amp; Inquiry</span>
                    <h2 className="font-headline-md text-headline-md text-on-surface">Send a Private Note</h2>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      Share your tasting preferences, bespoke gifting requirements, or questions below.
                    </p>
                  </div>

                  {!sent ? (
                    <form
                      className="flex flex-col gap-space-lg relative"
                      onSubmit={(e) => {
                        e.preventDefault();
                        setSent(true);
                      }}
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
                        <div className="flex flex-col gap-space-xs">
                          <label className="font-label-md text-label-md uppercase text-on-surface-variant" htmlFor="contact-name">
                            Name
                          </label>
                          <input
                            className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline px-space-md py-3.5 rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors duration-300"
                            id="contact-name"
                            name="name"
                            placeholder="Evelyn Vance"
                            required
                            type="text"
                          />
                        </div>
                        <div className="flex flex-col gap-space-xs">
                          <label className="font-label-md text-label-md uppercase text-on-surface-variant" htmlFor="contact-email">
                            Email
                          </label>
                          <input
                            className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline px-space-md py-3.5 rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors duration-300"
                            id="contact-email"
                            name="email"
                            placeholder="evelyn@example.com"
                            required
                            type="email"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md uppercase text-on-surface-variant" htmlFor="contact-subject">
                          Subject
                        </label>
                        <input
                          className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline px-space-md py-3.5 rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors duration-300"
                          id="contact-subject"
                          name="subject"
                          placeholder="Bespoke Tasting Box / Private Event Inquiry"
                          required
                          type="text"
                        />
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <label className="font-label-md text-label-md uppercase text-on-surface-variant" htmlFor="contact-message">
                          Message
                        </label>
                        <textarea
                          className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline px-space-md py-3.5 rounded-lg font-body-md text-body-md focus:outline-none focus:bg-surface-container transition-colors duration-300 resize-none"
                          id="contact-message"
                          name="message"
                          placeholder="Tell us about the occasion, desired cacao intensity, or delivery timeline..."
                          required
                          rows={5}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm">
                        <span className="font-body-md text-body-md text-on-surface-variant flex items-center gap-space-xs">
                          <span className="material-symbols-outlined text-primary text-[16px]">verified</span>
                          Discreet &amp; personal concierge handling
                        </span>
                        <button
                          className="bg-primary text-on-primary hover:bg-primary-fixed transition-colors duration-300 px-space-xl py-3.5 rounded-lg font-label-lg text-label-lg uppercase flex items-center justify-center gap-space-sm cursor-pointer"
                          type="submit"
                        >
                          <span>Send Message</span>
                          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex flex-col items-start gap-space-md bg-surface-container rounded-xl p-space-xl">
                      <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[24px]">check_circle</span>
                      </div>
                      <div className="flex flex-col gap-space-xs">
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">Note Received</h3>
                        <p className="font-body-md text-body-md text-on-surface-variant">
                          Thank you for reaching out to Nocturne &amp; Nectar. Our atelier concierge will respond to your
                          inquiry shortly.
                        </p>
                      </div>
                      <button
                        className="font-label-lg text-label-lg uppercase text-primary hover:text-primary-fixed transition-colors duration-300 mt-space-xs cursor-pointer"
                        onClick={() => setSent(false)}
                        type="button"
                      >
                        Send Another Note
                      </button>
                    </div>
                  )}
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
