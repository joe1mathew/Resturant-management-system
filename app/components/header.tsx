'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './cart-provider';
import { useWishlist } from './wishlist-provider';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const { count, hydrated } = useCart();
  const wishlist = useWishlist();

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
      <div className="h-20 max-w-7xl mx-auto px-margin-mobile lg:px-margin flex items-center justify-between">
        <Link
          className="font-headline-sm text-headline-sm tracking-tight text-primary hover:text-primary-fixed transition-colors duration-300"
          href="/"
        >
          Nocturne &amp; Nectar
        </Link>
        <nav className="hidden md:flex items-center gap-space-xl">
          {navItems.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'uppercase transition-colors duration-300 text-primary font-medium'
                    : 'font-label-lg text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-300'
                }
                href={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-space-lg">
          <Link aria-label={`Wishlist, ${wishlist.hydrated ? wishlist.count : 0} saved items`} className="relative flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors duration-300" href="/wishlist">
            <span className="material-symbols-outlined text-[22px]">favorite</span>
            <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center">{wishlist.hydrated ? wishlist.count : 0}</span>
          </Link>
          <Link
            aria-label="Shopping Cart"
            className="relative flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors duration-300"
            href="/cart"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_bag</span>
            <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center">
              {hydrated ? count : 0}
            </span>
          </Link>
          <Link
            aria-label="Admin profile login"
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary hover:bg-primary-fixed transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            href="/admin/login"
          >
            <span aria-hidden="true" className="material-symbols-outlined text-[18px]">person</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
