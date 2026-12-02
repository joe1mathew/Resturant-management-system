import { notFound } from 'next/navigation';
import CartPage from '../components/cart-page';
import CheckoutPage from '../components/checkout-page';
import ContactPage from '../components/contact-page';
import ProductPage from '../components/product-page';
import ShopPage from '../components/shop-page';
import WishlistPage from '../components/wishlist-page';

const pages: Record<string, React.ComponentType> = {
  shop: ShopPage,
  contact: ContactPage,
  cart: CartPage,
  product: ProductPage,
  checkout: CheckoutPage,
  wishlist: WishlistPage,
};

export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}

export default async function Route({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const Page = pages[page];
  if (!Page) notFound();
  return <Page />;
}
