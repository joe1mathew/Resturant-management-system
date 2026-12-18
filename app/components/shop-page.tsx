'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import { useWishlist } from './wishlist-provider';
import WishlistButton from './wishlist-button';
import { getItems } from '../lib/api';
import ProductImage from './product-image';

type ShopProduct = {
  id: string;
  name: string;
  tag: string;
  tagClass?: string;
  label: string;
  description: string;
  price: number;
  category: string;
  dietary: string[];
  bestselling: number;
  curated: number;
  search: string;
  image: string;
  alt: string;
};

const categoryFilters = [
  { label: 'All', value: 'all' },
  { label: 'Chocolate Chip', value: 'chocolate-chip' },
  { label: 'Stuffed', value: 'stuffed' },
  { label: 'Assorted Tins', value: 'assorted-tins' },
];
const dietaryFilters = [
  { label: 'All', value: 'all' },
  { label: 'Classic', value: 'classic' },
  { label: 'Vegan', value: 'vegan' },
  { label: 'Nut-Free', value: 'nut-free' },
];
const priceFilters = [
  { label: 'All', value: 'all' },
  { label: 'Under ₹28', value: 'under-28' },
  { label: '₹28–45', value: '28-45' },
  { label: '₹45+', value: '45-plus' },
];

function chipClass(active: boolean, padding = 'px-3.5') {
  return `${
    active
      ? 'bg-secondary-container text-on-surface'
      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
  } font-label-lg text-label-lg uppercase ${padding} py-1.5 rounded-lg transition-all duration-300`;
}

export default function ShopPage() {
  const { addItem } = useCart();
  const { has, hydrated } = useWishlist();
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [productError, setProductError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [dietary, setDietary] = useState('all');
  const [price, setPrice] = useState('all');
  const [sort, setSort] = useState('curated');
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getItems().then((rows) => {
      if (!active) return;
      setProducts(rows.map((item, index) => ({
        id: String(item.itemId ?? ''),
        name: String(item.name ?? ''),
        tag: '',
        label: `Item ID · ${String(item.itemId ?? '')}`,
        description: '',
        price: Number(item.price) || 0,
        category: 'all',
        dietary: [],
        bestselling: 0,
        curated: index,
        search: String(item.itemId ?? ''),
        image: String(item.imgUrl ?? ''),
        alt: String(item.name ?? 'Product'),
      })).filter((item) => item.id && item.name));
      setProductError('');
    }).catch((error: unknown) => {
      if (active) setProductError(error instanceof Error ? error.message : 'Could not load products.');
    }).finally(() => { if (active) setLoadingProducts(false); });
    return () => { active = false; };
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesSearch = !query || `${product.search} ${product.name}`.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || product.category === 'all' || product.category === category;
      const matchesDietary = dietary === 'all' || product.dietary.length === 0 || product.dietary.includes(dietary);
      let matchesPrice = true;
      if (price === 'under-28') matchesPrice = product.price < 28;
      else if (price === '28-45') matchesPrice = product.price >= 28 && product.price <= 45;
      else if (price === '45-plus') matchesPrice = product.price > 45;
      return matchesSearch && matchesCategory && matchesDietary && matchesPrice;
    });

    return [...result].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'bestselling') return b.bestselling - a.bestselling;
      return a.curated - b.curated;
    });
  }, [products, search, category, dietary, price, sort]);

  const resetAll = () => {
    setSearch('');
    setCategory('all');
    setDietary('all');
    setPrice('all');
    setSort('curated');
  };

  const addToCart = (product: ShopProduct) => {
    addItem(
      { id: product.id, name: product.name, variant: 'Atelier Box', price: product.price, image: product.image },
      1
    );
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <>
      <Header />
      <main className="w-full pt-20 bg-surface">
        <div className="flex flex-col w-full">
          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin pt-10 pb-8 lg:pt-14 lg:pb-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-lg">
              <div className="max-w-2xl">
                <div className="flex items-center gap-space-sm mb-space-sm">
                  <span className="font-label-md text-label-md uppercase text-primary">Atelier Collection</span>
                  <span className="text-outline">/</span>
                  <span className="font-label-md text-label-md uppercase text-on-surface-variant">Small-Batch 2025</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-space-sm">The Nocturne Vault</h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Single-origin cacao, cultured Normandy butter, and toasted botanicalsâ€”baked in small nocturnal batches
                  for unhurried indulgence.
                </p>
              </div>
              <div className="flex items-center gap-space-md text-on-surface-variant">
                <span className="font-label-md text-label-md uppercase">Showing</span>
                <span className="font-price-display text-price-display text-primary">{filtered.length}</span>
                <span className="font-label-md text-label-md uppercase">Creations</span>
              </div>
            </div>
          </section>

          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin pb-space-xl">
            <div className="bg-surface-container-low rounded-xl p-space-md lg:p-space-lg shadow-xl flex flex-col gap-space-lg">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                    search
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest text-on-surface placeholder:text-outline font-body-md text-body-md pl-12 pr-4 py-3.5 rounded-lg focus:outline-none focus:bg-surface-container transition-colors duration-300"
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by flavor, cacao origin, or ingredient (e.g., tahini, espresso, pistachio)..."
                    type="text"
                    value={search}
                  />
                </div>
                <div className="flex items-center gap-space-sm shrink-0">
                  <label className="font-label-md text-label-md uppercase text-on-surface-variant hidden sm:inline" htmlFor="sort-select">
                    Sort
                  </label>
                  <div className="relative w-full md:w-56">
                    <select
                      className="w-full appearance-none bg-surface-container-lowest text-on-surface font-body-md text-body-md pl-4 pr-10 py-3.5 rounded-lg focus:outline-none focus:bg-surface-container cursor-pointer transition-colors duration-300"
                      id="sort-select"
                      onChange={(e) => setSort(e.target.value)}
                      value={sort}
                    >
                      <option value="curated">Curated</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                      <option value="bestselling">Best Selling</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none text-[20px]">
                      expand_more
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pt-space-xs">
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="font-label-md text-label-md uppercase text-outline mr-1">Category</span>
                  {categoryFilters.map((chip) => (
                    <button
                      className={chipClass(category === chip.value)}
                      key={chip.value}
                      onClick={() => setCategory(chip.value)}
                      type="button"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="font-label-md text-label-md uppercase text-outline mr-1">Dietary</span>
                  {dietaryFilters.map((chip) => (
                    <button
                      className={chipClass(dietary === chip.value, 'px-3')}
                      key={chip.value}
                      onClick={() => setDietary(chip.value)}
                      type="button"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-space-sm">
                  <span className="font-label-md text-label-md uppercase text-outline mr-1">Price</span>
                  {priceFilters.map((chip) => (
                    <button
                      className={chipClass(price === chip.value, 'px-3')}
                      key={chip.value}
                      onClick={() => setPrice(chip.value)}
                      type="button"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="w-full max-w-7xl mx-auto px-margin-mobile lg:px-margin pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-mobile lg:gap-gutter">
              {productError && <p role="alert" className="col-span-full rounded-lg bg-rose-500/10 text-rose-200 px-4 py-3">{productError}</p>}
              {loadingProducts && <p className="col-span-full text-center py-12 text-on-surface-variant">Loading products…</p>}
              {!loadingProducts && !productError && filtered.map((product) => (
                <article
                  key={product.id}
                  className="product-card group bg-surface-container rounded-xl p-space-md flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-500"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden bg-surface-container-lowest mb-space-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <ProductImage src={product.image} alt={product.alt} label={product.id} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out" />
                      <WishlistButton className="absolute top-3 right-3 z-10" product={{ id: product.id, name: product.name, price: product.price, image: product.image, description: product.description, variant: 'Atelier Box' }} />
                      {product.tag && (
                        <span
                          className={`absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md ${
                            product.tagClass ?? 'text-primary'
                          } font-label-md text-label-md uppercase px-2.5 py-1 rounded`}
                        >
                          {product.tag}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-label-md text-label-md uppercase text-outline">{product.label}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">
                      <Link className="hover:text-primary transition-colors duration-300" href="/product">
                        {product.name}
                      </Link>
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-space-md">In stock information is managed in the admin inventory.</p>
                  </div>
                  <div className="flex items-center justify-between gap-space-md pt-space-sm">
                    <span className="font-price-display text-price-display text-primary">₹{product.price.toLocaleString('en-IN')}</span>
                    <button
                      className="bg-primary hover:bg-primary-fixed text-on-primary font-label-lg text-label-lg uppercase px-4 py-2.5 rounded-lg flex items-center gap-2 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
                      onClick={() => addToCart(product)}
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        {addedId === product.id ? 'check' : 'shopping_bag'}
                      </span>
                      <span>{addedId === product.id ? 'Added' : 'Add to Cart'}</span>
                    </button>
                  </div>
                    {hydrated && has(product.id) && <span className="sr-only">Saved to wishlist</span>}
                </article>
              ))}
            </div>

            {!loadingProducts && !productError && filtered.length === 0 && (
              <div className="flex flex-col items-center justify-center text-center py-20 bg-surface-container-low rounded-xl mt-space-lg">
                <span className="material-symbols-outlined text-primary text-[40px] mb-space-sm">bakery_dining</span>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-space-xs">
                  No Creations Match Your Selection
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-space-lg">
                  Adjust your flavor search or dietary filters to explore our full nocturnal collection.
                </p>
                <button
                  className="bg-primary text-on-primary font-label-lg text-label-lg uppercase px-6 py-3 rounded-lg hover:bg-primary-fixed transition-colors duration-300"
                  onClick={resetAll}
                  type="button"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}



