'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Cart', href: '/cart' },
  { label: 'Wishlist', href: '/wishlist' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  const pathname = usePathname();

  return (
    <footer className="w-full bg-surface-container-low py-space-xl">
      <div className="max-w-7xl mx-auto px-margin-mobile lg:px-margin flex flex-col md:flex-row items-center justify-between gap-space-lg">
        <div className="flex flex-col items-center md:items-start gap-space-xs">
          <span className="font-headline-sm text-headline-sm text-primary">Nocturne &amp; Nectar</span>
          <span className="font-body-md text-body-md text-on-surface-variant">Artisanal Cacao &amp; Biscuit Atelier</span>
        </div>
        <nav className="flex items-center gap-space-lg">
          {links.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'font-label-lg uppercase transition-colors duration-300 text-primary'
                    : 'font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300'
                }
                href={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-space-md text-on-surface-variant">
          <Link
            className="flex items-center gap-space-xs hover:text-primary transition-colors duration-300"
            href="/contact"
          >
            <span className="material-symbols-outlined text-[18px]">mail</span>
            <span className="font-body-md text-body-md">concierge@nocturneandnectar.com</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
