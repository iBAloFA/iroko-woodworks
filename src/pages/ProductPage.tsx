import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Ruler,
  ShieldCheck,
  ZoomIn,
} from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { Lightbox } from '../components/Lightbox';
import { ProductCard } from '../components/ProductCard';
import { QtyStepper } from '../components/BriefItemRow';
import { Reveal } from '../components/Reveal';
import { ShareRow } from '../components/ShareRow';
import { productUnitPrice, useStore } from '../context/StoreContext';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset, cn, formatNaira } from '../lib/utils';

const designLinkBySlug: Record<string, string> = {
  'emi-dining-table': '/design?piece=dining-table&w=260&d=100&wood=iroko&finish=natural&style=trestle&edge=live',
  'ita-coffee-tables': '/design?piece=coffee-table&w=110&d=60&wood=iroko&finish=natural&style=sled&edge=live',
  'bask-console': '/design?piece=console&w=200&d=42&wood=walnut&finish=natural&style=tapered&edge=eased',
  'oja-shelving': '/design?piece=shelving&w=240&d=230&wood=walnut&finish=natural&style=steel&edge=eased',
};

export function ProductPage() {
  const { slug = '' } = useParams();
  const { content } = useContent();
  const { products } = content;
  const product = products.find((p) => p.slug === slug);

  const [finishName, setFinishName] = useState(product?.finishes[0]?.name ?? '');
  const [qty, setQty] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { addProduct, notify, isSaved, toggleSaved, hasProduct, setBriefOpen } = useStore();

  usePageMeta(product?.name ?? 'Piece not found', product?.blurb);

  useEffect(() => {
    setFinishName(product?.finishes[0]?.name ?? '');
    setQty(1);
    setLightboxIndex(null);
  }, [slug, product]);

  if (!product) {
    return (
      <section className="bg-cream py-24">
        <div className="wrap-narrow text-center">
          <p className="eyebrow eyebrow-no-rule justify-center text-clay">Piece not found</p>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.8rem)]">That piece has left the bench.</h1>
          <p className="mx-auto mt-4 max-w-md text-ink/65">
            The link may be out of date. Browse the full collection or ask us about something similar.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/collection" className="btn btn-primary">
              Back to the collection
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Talk to a designer
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const finish = product.finishes.find((f) => f.name === finishName) ?? product.finishes[0];
  const unitPrice = productUnitPrice(product, finish.multiplier);
  const saved = isSaved(product.slug);
  const inBrief = hasProduct(product.slug);
  const designLink = designLinkBySlug[product.slug];
  const related = product.related
    .map((relatedSlug) => products.find((p) => p.slug === relatedSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="bg-cream pt-8 pb-16 md:pt-10 md:pb-20">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[0.66rem] tracking-[0.14em] text-ink/45 uppercase">
            <Link to="/" className="hover:text-clay">Home</Link>
            <ChevronRight size={12} />
            <Link to="/collection" className="hover:text-clay">Collection</Link>
            <ChevronRight size={12} />
            <Link to={`/collection?category=${product.category}`} className="hover:text-clay">
              {product.category}
            </Link>
            <ChevronRight size={12} />
            <span className="text-ink/70">{product.name}</span>
          </nav>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
            {/* Gallery */}
            <div>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  className="img-zoom group relative block aspect-square w-full overflow-hidden rounded-[2rem] bg-bone text-left"
                >
                  <span className="sr-only">Open image gallery for {product.name}: </span>
                  <img
                    src={asset(product.gallery[0]?.src ?? product.image)}
                    alt={product.gallery[0]?.alt ?? product.name}
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-ink/60 px-3.5 py-2 text-[0.76rem] font-semibold text-cream backdrop-blur transition group-hover:bg-ink">
                    <ZoomIn size={14} /> View gallery · {product.gallery.length}
                  </span>
                </button>
                {product.badge && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-5 left-5 rounded-full bg-cream/95 px-3.5 py-1.5 font-mono text-[0.64rem] tracking-[0.14em] text-ink uppercase backdrop-blur"
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-3" role="group" aria-label="Product images">
                {product.gallery.map((image, i) => (
                  <button
                    key={image.src + i}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Open image ${i + 1}: ${image.alt}`}
                    className="img-zoom aspect-square overflow-hidden rounded-2xl border-2 border-transparent bg-bone transition hover:border-clay"
                  >
                    <img src={asset(image.src)} alt="" className="h-full w-full object-cover" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="lg:sticky lg:top-[132px] lg:self-start">
              <p className="font-mono text-[0.66rem] tracking-[0.18em] text-clay uppercase">
                {product.category} · {product.space}
              </p>
              <h1 className="mt-3 text-[clamp(2.3rem,4.4vw,3.5rem)] leading-[0.98]">{product.name}</h1>
              <p className="mt-3 font-display text-[1.22rem] leading-snug text-clay italic">{product.tagline}</p>

              <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-2 border-y border-ink/10 py-5">
                <div>
                  <p className="font-mono text-[0.62rem] tracking-[0.16em] text-ink/45 uppercase">
                    {product.priceFrom ? 'Starting from' : 'Indicative price'}
                  </p>
                  <p className="mt-1 font-display text-[2.1rem] leading-none tabular-nums" data-testid="product-price">
                    {formatNaira(unitPrice)}
                  </p>
                </div>
                <p className="pb-1 text-[0.8rem] leading-snug text-ink/55">
                  {finish.name}
                  {finish.multiplier > 0 && (
                    <span className="ml-1.5 font-semibold text-clay">+{Math.round(finish.multiplier * 100)}%</span>
                  )}
                  <br />
                  {product.priceFrom ? 'Final price confirmed after survey.' : 'Fixed quote confirmed after your brief.'}
                </p>
              </div>

              <p className="mt-6 text-[0.96rem] leading-relaxed text-ink/70">{product.description}</p>

              {/* Finish selector */}
              <fieldset className="mt-7">
                <legend className="field-label !mb-2.5">
                  Finish · <span className="text-ink/85 normal-case">{finish.name}</span>
                </legend>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {product.finishes.map((option) => {
                    const active = option.name === finish.name;
                    const optionPrice = productUnitPrice(product, option.multiplier);
                    return (
                      <button
                        key={option.name}
                        type="button"
                        onClick={() => setFinishName(option.name)}
                        aria-pressed={active}
                        className={cn(
                          'rounded-2xl border px-4 py-3 text-left transition-all',
                          active
                            ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--color-clay)]'
                            : 'border-ink/12 bg-[#fbf8f2] hover:border-ink/35',
                        )}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[0.88rem] font-semibold text-ink">{option.name}</span>
                          {active && <Check size={14} className="flex-none text-clay" />}
                        </span>
                        <span className="mt-1 block text-[0.76rem] leading-snug text-ink/55">{option.note}</span>
                        <span className="mt-1.5 block font-mono text-[0.68rem] tracking-[0.04em] text-ink/65">
                          {formatNaira(optionPrice)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Quantity + add */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <QtyStepper qty={qty} onChange={setQty} label={`Quantity for ${product.name}`} />
                <button
                  type="button"
                  onClick={() => {
                    addProduct(product, finish.name, qty);
                    notify(`${qty} × ${product.name} added to your brief`);
                  }}
                  className="btn btn-clay btn-lg min-w-[13rem] flex-1"
                  data-testid="add-to-brief"
                >
                  Add to brief · {formatNaira(unitPrice * qty)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleSaved(product.slug);
                    notify(saved ? `Removed ${product.name} from saved` : `Saved ${product.name} for later`, 'info');
                  }}
                  aria-pressed={saved}
                  aria-label={saved ? `Remove ${product.name} from saved pieces` : `Save ${product.name} for later`}
                  className={cn(
                    'flex h-12 w-12 flex-none items-center justify-center rounded-full border transition-all',
                    saved
                      ? 'border-clay bg-clay text-cream'
                      : 'border-ink/15 text-ink/65 hover:border-ink/45 hover:text-ink',
                  )}
                >
                  <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              {inBrief && (
                <button
                  type="button"
                  onClick={() => setBriefOpen(true)}
                  className="mt-3 text-[0.82rem] font-semibold text-moss underline decoration-moss/30 underline-offset-4 transition hover:decoration-moss"
                >
                  This piece is in your brief — review it now
                </button>
              )}

              <ul className="mt-7 grid gap-3 border-t border-ink/10 pt-6 text-[0.86rem] text-ink/68 sm:grid-cols-3">
                <li className="flex items-start gap-2.5">
                  <Clock size={16} className="mt-0.5 flex-none text-clay" />
                  <span>
                    <span className="block font-semibold text-ink">Lead time</span>
                    {product.leadTime}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 flex-none text-clay" />
                  <span>
                    <span className="block font-semibold text-ink">Made in</span>
                    Ogudu Workshop, Lagos
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck size={16} className="mt-0.5 flex-none text-clay" />
                  <span>
                    <span className="block font-semibold text-ink">Guarantee</span>
                    36-month structural
                  </span>
                </li>
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {designLink ? (
                  <Link to={designLink} className="link-line text-clay">
                    <Ruler size={14} /> Design a custom size in the studio
                  </Link>
                ) : (
                  <Link to="/commission" className="link-line text-clay">
                    <Ruler size={14} /> Commission a variation of this piece
                  </Link>
                )}
                <span className="hidden h-4 w-px bg-ink/15 sm:block" />
                <ShareRow title={product.name} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story strip */}
      <section className="bg-bone py-16 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-clay">In the room &amp; at the bench</p>
            <blockquote className="mt-6 font-display text-[clamp(1.6rem,2.8vw,2.3rem)] leading-[1.2] font-light tracking-[-0.015em] text-ink">
              {product.makerNote}
            </blockquote>
            <p className="mt-6 max-w-md text-[0.94rem] leading-relaxed text-ink/65">{product.blurb}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {product.gallery.slice(1, 4).map((image, i) => (
                <button
                  key={image.src + i}
                  type="button"
                  onClick={() => setLightboxIndex(i + 1)}
                  className="img-zoom group relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand text-left"
                  aria-label={`Open image: ${image.alt}`}
                >
                  <img
                    src={asset(image.src)}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent opacity-80" />
                  <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition group-hover:opacity-100">
                    <ZoomIn size={14} />
                  </span>
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Specifications */}
      <section className="bg-cream py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-clay">Specifications</p>
            <h2 className="mt-5 text-[clamp(2rem,3.6vw,2.9rem)]">Measured, material, made to last.</h2>
            <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[9.5rem_1fr] gap-4 py-3.5 sm:grid-cols-[13rem_1fr]">
                  <dt className="font-mono text-[0.68rem] tracking-[0.14em] text-ink/50 uppercase">{spec.label}</dt>
                  <dd className="text-[0.94rem] font-medium text-ink">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-8 font-mono text-[0.68rem] tracking-[0.16em] text-ink/50 uppercase">
              Materials &amp; finishes
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.materials.map((material) => (
                <li key={material} className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-[#fbf8f2] px-3.5 py-1.5 text-[0.82rem] font-medium text-ink/80">
                  <Check size={13} className="text-clay" /> {material}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-8">
              <p className="eyebrow eyebrow-no-rule font-mono text-[0.66rem] tracking-[0.18em] text-clay uppercase">
                Care &amp; keeping
              </p>
              <h3 className="mt-3 font-display text-[1.8rem] leading-tight">A little attention goes a long way.</h3>
              <div className="mt-4">
                <Accordion
                  defaultOpen={0}
                  items={product.care.map((line, i) => ({
                    title: ['Everyday care', 'Feeding the timber', 'Handling & moving'][i] ?? `Care note ${i + 1}`,
                    content: line,
                  }))}
                />
              </div>
              <div className="mt-6 rounded-2xl bg-bone/70 px-4 py-3.5 text-[0.82rem] leading-relaxed text-ink/65">
                Every piece arrives with a care card and a timber card naming its species, origin and moisture
                reading. Questions later? Write to us — aftercare is part of the job.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-cream pb-20 md:pb-28">
          <div className="wrap border-t border-ink/10 pt-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-clay">Pairs well with</p>
                <h2 className="mt-4 text-[clamp(2rem,3.8vw,3rem)]">Finish the room.</h2>
              </div>
              <Link to="/collection" className="link-line text-clay">
                Back to the collection <ArrowRight size={15} />
              </Link>
            </div>
            <div className="mt-9 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, i) => (
                <Reveal key={item.slug} delay={i * 80}>
                  <ProductCard product={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        images={product.gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}
