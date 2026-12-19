import { Link } from 'react-router-dom';
import { Check, Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../data/products';
import { asset, cn, formatNaira } from '../lib/utils';

export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const { addProduct, notify, isSaved, toggleSaved, hasProduct } = useStore();
  const saved = isSaved(product.slug);
  const inBrief = hasProduct(product.slug);

  return (
    <article className={cn('group flex flex-col', className)} data-testid={`product-card-${product.slug}`}>
      <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-bone">
        <Link to={`/collection/${product.slug}`} className="block h-full w-full" aria-label={`View ${product.name}`}>
          <img
            src={asset(product.image)}
            alt={`${product.name} — ${product.blurb}`}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-70" />

        {product.badge && (
          <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-ink uppercase backdrop-blur">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            toggleSaved(product.slug);
            notify(saved ? `Removed ${product.name} from saved` : `Saved ${product.name} for later`, 'info');
          }}
          aria-label={saved ? `Remove ${product.name} from saved pieces` : `Save ${product.name} for later`}
          aria-pressed={saved}
          className={cn(
            'absolute top-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition-all',
            saved
              ? 'border-clay bg-clay text-cream'
              : 'border-cream/40 bg-ink/25 text-cream hover:bg-cream hover:text-ink',
          )}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="rounded-full bg-cream/95 px-3 py-1.5 font-mono text-[0.64rem] tracking-[0.12em] text-ink uppercase backdrop-blur">
            {product.leadTime}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[0.64rem] tracking-[0.16em] text-clay uppercase">
            {product.category}
          </p>
          <p className="font-mono text-[0.68rem] tracking-[0.08em] text-ink/50">{product.space}</p>
        </div>

        <h3 className="mt-1.5 font-display text-[1.4rem] leading-[1.1] tracking-[-0.02em]">
          <Link to={`/collection/${product.slug}`} className="transition-colors hover:text-clay">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.86rem] leading-relaxed text-ink/60">{product.tagline}</p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-3.5">
          <p className="font-display text-[1.2rem] leading-none text-ink tabular-nums">
            {product.priceFrom && <span className="mr-1 font-sans text-[0.68rem] font-medium tracking-[0.08em] text-ink/50 uppercase">from</span>}
            {formatNaira(product.price)}
          </p>
          <button
            type="button"
            onClick={() => {
              addProduct(product, product.finishes[0].name, 1);
              notify(`${product.name} added to your brief`);
            }}
            className={cn(
              'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[0.78rem] font-semibold transition-all',
              inBrief
                ? 'bg-moss/15 text-moss hover:bg-moss hover:text-cream'
                : 'bg-ink text-cream hover:bg-clay',
            )}
          >
            {inBrief ? <Check size={14} /> : <Plus size={14} />}
            {inBrief ? 'In brief' : 'Add to brief'}
            <span className="sr-only"> — {product.name}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
