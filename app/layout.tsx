import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from './components/cart-provider';
import { WishlistProvider } from './components/wishlist-provider';

export const metadata: Metadata = {
  title: 'Nocturne & Nectar — Artisanal Cacao & Biscuit Atelier',
  description: 'Small-batch cacao biscuits, baked after dark.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="dark" lang="en">
      <body className="bg-surface font-body-md text-body-md text-on-surface">
        <CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider>
      </body>
    </html>
  );
}
