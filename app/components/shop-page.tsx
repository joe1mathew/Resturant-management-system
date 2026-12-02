'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import Footer from './footer';
import Header from './header';
import { useCart } from './cart-provider';
import { useWishlist } from './wishlist-provider';
import WishlistButton from './wishlist-button';

type ShopProduct = {
  id: string;
  name: string;
  tag: string;
  tagClass?: string;
  label: string;
  description: string;
  price: number;
  category: 'chocolate-chip' | 'stuffed' | 'assorted-tins';
  dietary: string[];
  bestselling: number;
  curated: number;
  search: string;
  image: string;
  alt: string;
};

const products: ShopProduct[] = [
  {
    id: 'obsidian-noir-75',
    name: 'Obsidian Noir 75%',
    tag: 'Batch No. 09',
    label: 'Chocolate Chip · Nut-Free',
    description: 'Browned Normandy butter dough studded with single-origin 75% dark cacao feves and smoked Maldon sea salt.',
    price: 26,
    category: 'chocolate-chip',
    dietary: ['classic', 'nut-free'],
    bestselling: 98,
    curated: 1,
    search: 'obsidian noir 75% chocolate chip sea salt valrhona cacao butter',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA9IXta2E6HCQBOkLcDuM7uYQXbw5_WA6vxyLTIJaWU4-E5xm1NdXP1MrK6fB4RMvgm7_ZgRk7Fkqy0tVKGghr_4ofp5gzun_-aPlnF1jG0Lf-Viqg95oIf4rxxk4MS-Vm1FdmSV1jn7B8v6qZoajHRvngm34k3XoiLOZaPOKUyr_dx5NaBS2Ge4hyT-JsvF8KHrXxH8h1XM2ROOC4fXHPTitw9yC7iOY2rST9N5Ikj',
    alt: 'Artisanal dark chocolate chip cookie broken slightly to reveal molten 75% cacao pools and flaky sea salt crystals on a matte obsidian slate surface.',
  },
  {
    id: 'velvet-pistachio-praline',
    name: 'Velvet Pistachio Praline',
    tag: 'Best Seller',
    label: 'Stuffed · Classic',
    description:
      'Toasted Sicilian pistachio cream encased in caramelized white chocolate dough with a whisper of green cardamom.',
    price: 32,
    category: 'stuffed',
    dietary: ['classic'],
    bestselling: 95,
    curated: 2,
    search: 'velvet pistachio praline stuffed white chocolate cardamom rosewater',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAuf7AF5eQIe-rhI4pDHH8rGDStoAFq1IAXHyms8641Vr8ZdZhNekTHX77V9ZZJ6N2XIUqpJWet85CP-UvOqjU-4wTz-XZLrAgR4RoJ5g23E8h8AgAw6d1DepDBNeRYOtYaIx2ehQy2qTl2dhpy34U4lig-J5h9m0reRve_cbbb6lTVLA0ZFDwEV14BGciPwSisdz1B8x7riUq9YnEQvB1KWos7otqCXSU7gXJTJyXY',
    alt: 'Thick gourmet stuffed cookie sliced in half showing a lush emerald roasted Sicilian pistachio praline core.',
  },
  {
    id: 'black-sesame-tahini',
    name: 'Black Sesame & Tahini',
    tag: 'Plant-Based',
    tagClass: 'text-secondary',
    label: 'Stuffed · Vegan · Nut-Free',
    description:
      'Roasted black sesame crumb cradling a molten salted tahini caramel core—rich, earthy, and completely plant-based.',
    price: 30,
    category: 'stuffed',
    dietary: ['vegan', 'nut-free'],
    bestselling: 88,
    curated: 3,
    search: 'black sesame tahini caramel vegan nut-free dark cocoa',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDQFQ-g8b4GyP4XOeYCKxvzREb0CEoAgyC9G9Q7mUYePOWJyz_LKJEFuuBJQNVHpULNqCeEFCdp9w_ua93laYdwk0ezhCqlfP--iVIj-wcg2E-rddtTBESiceiGaI0Ra_g7kDmQD1J9YoC-RFi99NskE7hJBOHRQ52fz_VfuNl0BsZCI54e21ASbzRtGttudMtK1-zH1iSxMknKBH_yYKb-Hkk6ptiAHP_53ZuIK612',
    alt: 'Deep charcoal-hued black sesame cookie with a glossy molten tahini caramel center and toasted sesame seeds.',
  },
  {
    id: 'nocturne-tasting-tin',
    name: 'The Nocturne Tasting Tin',
    tag: 'Signature Gift',
    label: 'Assorted Tins · Classic',
    description:
      'Twelve curated atelier cookies presented in our matte-obsidian keepsake tin with wax-sealed tasting notes.',
    price: 58,
    category: 'assorted-tins',
    dietary: ['classic'],
    bestselling: 99,
    curated: 4,
    search: 'nocturne tasting tin assorted 12 cookies gift box',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBW6QfsS11lrCZKDlA013sJCtXH5xiU8zP1kfcNxm8kXppBxPkp_xl3tVPAyGrOSi52G-US-RaxmFuj42UCKeIA8KUVoVBIZAISxLji23Zlxt0vgc-MJKP6tBAGmLdasKPh1lJ2bZiLMflo3kH73xMmhWcBTiJ7MzpxTl7cUL54d8S6VUPmkIeqAJ5NasSCMJjPGogU8yUtL2s90878EVzyRzGQOBnqb7PSYsxYUXDF',
    alt: 'Luxury matte black embossed metal keepsake tin opened to reveal twelve artisanal cookies in black fluted paper.',
  },
  {
    id: 'midnight-espresso-chunk',
    name: 'Midnight Espresso Chunk',
    tag: '',
    label: 'Chocolate Chip · Nut-Free',
    description: 'Cold-brewed Ethiopian espresso folded into dark muscovado dough with bittersweet 70% cacao shards.',
    price: 28,
    category: 'chocolate-chip',
    dietary: ['classic', 'nut-free'],
    bestselling: 91,
    curated: 5,
    search: 'espresso hazelnut gianduja dark chocolate chip coffee',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDO0njXGaezZaGNI-3iyHwbVRzTDhKTrzE5E9m1apZ1nlVWV1Y2e-Pmy8q6wFFc_xsL-xMWaEBUibcRUdPjoUnCx9-fiMh8ZH6BVxCnlbKLu4fCPHMRurer1qs9nMV8CoewleRtOhReOdCT9D_kA2SWbggiPYPqIHUe0nbALqkjUFMxvNj7_nOzcMzRKYA6t8nfkZOKkQfFD6c9ybvg7j4pMrz5dOfJdJoOoBY36luO',
    alt: 'Artisanal espresso-infused chocolate chip cookie with crisp caramelized edges and dark cocoa chunks on brushed slate.',
  },
  {
    id: 'piedmont-gianduja-truffle',
    name: 'Piedmont Gianduja Truffle',
    tag: '',
    label: 'Stuffed · Classic',
    description: 'Roasted Piedmont hazelnut ganache sealed inside Dutch-process black cocoa dough with toasted hazelnut nibs.',
    price: 34,
    category: 'stuffed',
    dietary: ['classic'],
    bestselling: 86,
    curated: 6,
    search: 'hazelnut gianduja truffle stuffed ferrero chocolate',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAVGqzETz5iEI2ELNSxlm6esPO6mhiEFo3KJs9af7TeYopJTBxdZL-DTdV1pyN74ErNdwHwq2Tdm_lu3MfvTedqzzh8WfCbjGVcS71FbMeIRldapdaGteSgfGy54pnDnQiEsIte5-cia0OJ9Yxtg6m6AwbowZWr65NEcKw23vuP8NrbxvmnNmHmc5ACNU-hueh2eNZ4la23JP41O_CcmoUOAgzwxMOcZIQaUV7caB0c',
    alt: 'Decadent double-cocoa cookie broken open to reveal a silky Piedmont hazelnut gianduja truffle center.',
  },
  {
    id: 'smoked-maple-pecan',
    name: 'Smoked Maple & Pecan',
    tag: '',
    label: 'Chocolate Chip · Vegan',
    description: 'Bourbon-barrel smoked maple dough with toasted Texas pecans and single-estate 72% vegan dark chocolate.',
    price: 27,
    category: 'chocolate-chip',
    dietary: ['vegan'],
    bestselling: 82,
    curated: 7,
    search: 'vegan smoked maple pecan dark chocolate chip plant-based',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDl4DAA5QZSEPFGQokFh5hQeIEgDlRKeW6SCVGlr04lTTDdnRiH0wp0D3cbwtkYtAzGrYJmFSWBWeOYvTjR5loK4r0BJMTpq3zEKZtAowLyoTR0YzOOy2wnwv-gdIyFob58iuvcJoXF7NvifFDYfjGtfdjbsMu8-lZt5R33lopJ92YGg22Yp8b_zfwItOSsJLAj09sfAs4_94-HgnYsTa1ib7CWARCdgzD-Ff7DGcK4',
    alt: 'Golden-brown artisanal vegan cookie studded with dark chocolate chunks and glazed toasted pecans.',
  },
  {
    id: 'botanical-reserve-tin',
    name: 'Botanical Reserve Tin',
    tag: '',
    label: 'Assorted Tins · Vegan · Nut-Free',
    description: 'Eight allergen-conscious, plant-based creations featuring Uji matcha, black sesame, and 75% cacao.',
    price: 46,
    category: 'assorted-tins',
    dietary: ['vegan', 'nut-free'],
    bestselling: 79,
    curated: 8,
    search: 'botanical vegan nut-free tin assorted 8 cookies gift',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBW_GUuguaHEzxcV9zrOhH8If6Q8LO8jp81bVnh717JwvEmDgWAQ6uz7cp0pVtZIh_Qq6ULPNao4ZeW2ompqyaB5T6bBySvGK2Bs33YkaBuhvHJTNlOsmlvWVCzUcMOWVtWWJ7rKtL_YN_abyCJ197gELSU8rKSX25fZ0g23x9x_v-U39vq4cyMDuKpLK838ELdxn2ERILFU_yN04Cm4b4HaAtlb3m82RCgS529TqoP',
    alt: 'Sleek charcoal gift tin containing eight plant-based, nut-free artisanal cookies arranged on dark linen.',
  },
  {
    id: 'salted-miso-caramel',
    name: 'Salted Miso Caramel',
    tag: '',
    label: 'Stuffed · Nut-Free',
    description: 'Aged white miso caramel tucked inside toasted milk-powder dough—umami-rich, buttery, and deeply balanced.',
    price: 29,
    category: 'stuffed',
    dietary: ['classic', 'nut-free'],
    bestselling: 84,
    curated: 9,
    search: 'salted miso caramel stuffed brown butter cookie',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyMnaEX9EAQOMWmmLjQ8_IQ78zLQbfHlXwg42i63PScyxXXFSno_sNi39iA83BekgEyPcdrJcoU1-MysojBrQYh0gaZ624-rG_yOl4iwuINx7WWpgb88YCnSZfxWlSk0e-2H2SpPa2fW6EC1gCorStAhgnlt3wbsj8-i6U6M7LlFNVTrutyJvr1s7YFXMYMbNi4n_sGqa2SLZZvpPbPjbVhfxeyB4w1A6gMICQxU9S',
    alt: 'Thick browned-butter cookie pulled apart to show a stretchy, glossy amber white-miso caramel center.',
  },
];

const categoryFilters = [
  { value: 'all', label: 'All' },
  { value: 'chocolate-chip', label: 'Chocolate Chip' },
  { value: 'stuffed', label: 'Stuffed' },
  { value: 'assorted-tins', label: 'Assorted Tins' },
];

const dietaryFilters = [
  { value: 'all', label: 'All' },
  { value: 'classic', label: 'Classic' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'nut-free', label: 'Nut-Free' },
];

const priceFilters = [
  { value: 'all', label: 'All' },
  { value: 'under-28', label: 'Under $28' },
  { value: '28-45', label: '$28–$45' },
  { value: '45-plus', label: '$45+' },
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
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [dietary, setDietary] = useState('all');
  const [price, setPrice] = useState('all');
  const [sort, setSort] = useState('curated');
  const [addedId, setAddedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesSearch = !query || `${product.search} ${product.name}`.toLowerCase().includes(query);
      const matchesCategory = category === 'all' || product.category === category;
      const matchesDietary = dietary === 'all' || product.dietary.includes(dietary);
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
  }, [search, category, dietary, price, sort]);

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
                  Single-origin cacao, cultured Normandy butter, and toasted botanicals—baked in small nocturnal batches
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
              {filtered.map((product) => (
                <article
                  key={product.id}
                  className="product-card group bg-surface-container rounded-xl p-space-md flex flex-col justify-between shadow-md hover:shadow-xl transition-all duration-500"
                >
                  <div>
                    <div className="relative aspect-[4/5] w-full rounded-lg overflow-hidden bg-surface-container-lowest mb-space-md">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        alt={product.alt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                        src={product.image}
                      />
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
                    <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-space-md">
                      {product.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-space-md pt-space-sm">
                    <span className="font-price-display text-price-display text-primary">${product.price}</span>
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

            {filtered.length === 0 && (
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
