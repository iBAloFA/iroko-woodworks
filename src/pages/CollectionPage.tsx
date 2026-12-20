import { useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Ruler, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { categoryOrder, type Product, type ProductCategory } from '../data/products';
import { usePageMeta } from '../hooks/usePageMeta';

const materialFilters: { id: string; label: string; keywords: string[] }[] = [
  { id: 'iroko', label: 'Iroko', keywords: ['iroko'] },
  { id: 'walnut', label: 'African walnut', keywords: ['walnut'] },
  { id: 'oak', label: 'Oak', keywords: ['oak'] },
  { id: 'ash', label: 'Ash', keywords: ['ash'] },
  { id: 'mahogany', label: 'Sapele mahogany', keywords: ['mahogany', 'sapele'] },
  { id: 'teak', label: 'Teak', keywords: ['teak'] },
  { id: 'upholstery', label: 'Leather & fabric', keywords: ['leather', 'boucl', 'velvet', 'linen'] },
];

const sortOptions = [
  { id: 'featured', label: 'Curated order' },
  { id: 'price-asc', label: 'Price · low to high' },
  { id: 'price-desc', label: 'Price · high to low' },
  { id: 'name', label: 'Name · A to Z' },
];

const productText = (product: Product) =>
  `${product.name} ${product.blurb} ${product.description} ${product.materials.join(' ')} ${product.finishes
    .map((f) => f.name)
    .join(' ')}`.toLowerCase();

const categories: Array<'All' | ProductCategory> = ['All', ...categoryOrder];

export function CollectionPage() {
  usePageMeta(
    'The Collection',
    'Twelve made-to-order furniture pieces in solid timber — dining tables, seating, storage, beds and architectural joinery, hand-built in Lagos.',
  );
  const { content } = useContent();
  const { categoryCopy, products } = content;
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get('category') ?? 'All';
  const category = (categories.includes(categoryParam as ProductCategory) ? categoryParam : 'All') as
    | 'All'
    | ProductCategory;
  const query = searchParams.get('q') ?? '';
  const material = searchParams.get('material') ?? 'all';
  const sort = sortOptions.some((s) => s.id === searchParams.get('sort'))
    ? searchParams.get('sort')!
    : 'featured';

  // React Router applies navigations in transitions, so its functional updater can
  // read stale params when two controls change in quick succession. Merge against
  // the latest pending params instead, and reset when the URL changes externally.
  const pendingParams = useRef<URLSearchParams | null>(null);

  useEffect(() => {
    pendingParams.current = null;
  }, [searchParams]);

  const update = (key: string, value: string, defaultValue?: string) => {
    const next = new URLSearchParams(pendingParams.current ?? searchParams);
    if (!value || value === defaultValue) next.delete(key);
    else next.set(key, value);
    pendingParams.current = next;
    setSearchParams(next, { replace: true });
  };

  const clearFilters = () => {
    const next = new URLSearchParams();
    pendingParams.current = next;
    setSearchParams(next, { replace: true });
  };

  const hasFilters = category !== 'All' || query.trim() !== '' || material !== 'all' || sort !== 'featured';

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tokens = q.split(/\s+/).filter(Boolean);
    const materialDef = materialFilters.find((m) => m.id === material);

    const filtered = products.filter((product) => {
      if (category !== 'All' && product.category !== category) return false;
      if (materialDef) {
        const text = productText(product);
        if (!materialDef.keywords.some((k) => text.includes(k))) return false;
      }
      if (tokens.length > 0) {
        const text = `${productText(product)} ${product.tagline} ${product.space} ${product.badge ?? ''}`;
        if (!tokens.every((token) => text.includes(token))) return false;
      }
      return true;
    });

    const sorted = [...filtered];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sort === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else
      sorted.sort((a, b) => {
        const order = products.indexOf(a) - products.indexOf(b);
        return order;
      });
    return sorted;
  }, [category, query, material, sort, products]);

  const copy = categoryCopy[category] ?? categoryCopy.All;

  return (
    <>
      {/* Page head */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-12 md:pt-14 md:pb-16">
        <div
          aria-hidden="true"
          className="ring-wood pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full opacity-60"
        />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
            <Link to="/" className="transition-colors hover:text-clay">
              Home
            </Link>
            <span className="mx-2.5" aria-hidden="true">
              /
            </span>
            <span className="text-ink/75">Collection</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-clay">Made to order · Lagos</p>
              <h1 className="mt-4 text-[clamp(2.8rem,6.4vw,5.2rem)]">{copy.title}</h1>
              <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink/65">{copy.intro}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/design" className="btn btn-outline">
                <Ruler size={15} /> Custom size? Use the studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-cream pb-20 md:pb-28">
        <div className="wrap">
          <div className="sticky top-[104px] z-20 -mx-4 bg-cream/95 px-4 pt-5 pb-4 backdrop-blur-xl md:top-[112px] md:-mx-6 md:px-6">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="chip"
                  aria-pressed={category === cat}
                  onClick={() => update('category', cat, 'All')}
                >
                  {cat}
                  <span className="font-mono text-[0.64rem] opacity-55">
                    {cat === 'All' ? products.length : products.filter((p) => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-col gap-3 border-t border-ink/8 pt-3 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative flex-1 lg:max-w-sm">
                <span className="sr-only">Search the collection</span>
                <Search size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink/45" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => update('q', event.target.value)}
                  placeholder="Search pieces, e.g. dining table or walnut…"
                  className="field h-11 min-h-0 rounded-full pr-9 pl-10 text-[0.88rem]"
                  data-testid="collection-search"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => update('q', '')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink/45 hover:bg-ink/8 hover:text-ink"
                  >
                    <X size={13} />
                  </button>
                )}
              </label>

              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-[0.8rem] font-medium text-ink/60">
                  <SlidersHorizontal size={14} className="text-ink/45" />
                  <span className="sr-only sm:not-sr-only">Timber</span>
                  <select
                    value={material}
                    onChange={(event) => update('material', event.target.value, 'all')}
                    className="field h-11 min-h-0 w-auto rounded-full py-0 pr-8 pl-4 text-[0.84rem]"
                    aria-label="Filter by timber"
                  >
                    <option value="all">All timbers</option>
                    {materialFilters.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </label>

                <select
                  value={sort}
                  onChange={(event) => update('sort', event.target.value, 'featured')}
                  className="field h-11 min-h-0 w-auto rounded-full py-0 pr-8 pl-4 text-[0.84rem]"
                  aria-label="Sort pieces"
                  data-testid="collection-sort"
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="text-[0.86rem] text-ink/60" data-testid="collection-count" aria-live="polite">
              Showing <span className="font-semibold text-ink">{results.length}</span> of {products.length} pieces
              {query.trim() && (
                <>
                  {' '}
                  for “<span className="font-semibold text-ink">{query.trim()}</span>”
                </>
              )}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-clay transition hover:text-clay-dark"
              >
                <X size={13} /> Clear all filters
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((product, i) => (
                <Reveal key={product.slug} delay={(i % 3) * 70}>
                  <ProductCard product={product} priority={i < 3} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center rounded-[2rem] border border-dashed border-ink/20 bg-bone/40 px-6 py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-cream text-clay">
                <Search size={24} strokeWidth={1.5} />
              </span>
              <h2 className="mt-5 font-display text-[1.9rem]">Nothing matches those filters — yet.</h2>
              <p className="mt-2 max-w-md text-[0.94rem] leading-relaxed text-ink/60">
                Try a broader search, or tell us what you had in mind. Most of what we make never appears in
                the collection at all.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button type="button" onClick={clearFilters} className="btn btn-primary btn-sm">
                  Clear filters
                </button>
                <Link to="/design" className="btn btn-outline btn-sm">
                  Configure a custom piece
                </Link>
              </div>
            </div>
          )}

          <Reveal className="mt-16 flex flex-col items-center gap-4 rounded-[2rem] bg-ink px-6 py-10 text-center text-cream sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-mono text-[0.64rem] tracking-[0.18em] text-brass-light uppercase">
                Not seeing your exact size?
              </p>
              <p className="mt-2 max-w-xl font-display text-[1.7rem] leading-tight">
                Every piece here can be resized, re-timbered and reimagined for your room.
              </p>
            </div>
            <div className="flex flex-none flex-wrap justify-center gap-3">
              <Link to="/design" className="btn btn-light">
                Open the Design Studio <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-brass-outline">
                Talk to a designer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
