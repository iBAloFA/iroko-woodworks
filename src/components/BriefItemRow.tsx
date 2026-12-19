import { Link } from 'react-router-dom';
import { Minus, Plus, Ruler, Trash2 } from 'lucide-react';
import { useStore, type BriefItem } from '../context/StoreContext';
import { serializeDesign } from '../lib/design';
import { asset, formatNaira } from '../lib/utils';

export function QtyStepper({
  qty,
  onChange,
  label,
  small = false,
}: {
  qty: number;
  onChange: (qty: number) => void;
  label: string;
  small?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-center rounded-full border border-ink/15 bg-cream ${
        small ? 'h-8' : 'h-10'
      }`}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        disabled={qty <= 1}
        aria-label="Decrease quantity"
        className={`flex items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/6 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent ${
          small ? 'h-8 w-8' : 'h-10 w-10'
        }`}
      >
        <Minus size={small ? 13 : 15} />
      </button>
      <span
        aria-live="polite"
        className={`text-center font-mono text-[0.8rem] font-semibold tabular-nums ${small ? 'w-6' : 'w-8'}`}
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= 20}
        aria-label="Increase quantity"
        className={`flex items-center justify-center rounded-full text-ink/70 transition hover:bg-ink/6 hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent ${
          small ? 'h-8 w-8' : 'h-10 w-10'
        }`}
      >
        <Plus size={small ? 13 : 15} />
      </button>
    </div>
  );
}

export function BriefItemRow({ item, onNavigate }: { item: BriefItem; onNavigate?: () => void }) {
  const { setQty, removeItem, notify } = useStore();

  return (
    <li className="flex gap-4 py-5" data-testid={`brief-item-${item.kind}`}>
      {item.kind === 'product' ? (
        <Link
          to={`/collection/${item.slug}`}
          onClick={onNavigate}
          className="img-zoom h-24 w-24 flex-none overflow-hidden rounded-xl bg-bone"
          aria-label={`View ${item.name}`}
        >
          <img
            src={asset(item.image)}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </Link>
      ) : (
        <div className="flex h-24 w-24 flex-none items-center justify-center rounded-xl border border-ink/10 bg-bone/70 text-clay">
          <Ruler size={26} strokeWidth={1.4} />
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {item.kind === 'product' ? (
              <Link
                to={`/collection/${item.slug}`}
                onClick={onNavigate}
                className="block text-[0.92rem] leading-snug font-semibold text-ink hover:text-clay"
              >
                {item.name}
              </Link>
            ) : (
              <p className="text-[0.92rem] leading-snug font-semibold text-ink">{item.title}</p>
            )}
            {item.kind === 'product' ? (
              <p className="mt-1 text-[0.78rem] text-ink/60">
                {item.finish} · {formatNaira(item.unitPrice)} each
              </p>
            ) : (
              <div className="mt-1.5 space-y-0.5 text-[0.76rem] leading-relaxed text-ink/60">
                {item.lines.slice(0, 4).map((line) => (
                  <p key={line.label}>
                    <span className="text-ink/45">{line.label}:</span> {line.value}
                  </p>
                ))}
                <p className="text-ink/70">{formatNaira(item.unitPrice)} each · made to order</p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              removeItem(item.id);
              notify(`Removed ${item.kind === 'product' ? item.name : 'custom design'} from your brief`, 'info');
            }}
            aria-label={`Remove ${item.kind === 'product' ? item.name : item.title} from brief`}
            className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-ink/45 transition hover:bg-clay/10 hover:text-clay"
          >
            <Trash2 size={15} />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <QtyStepper
            small
            qty={item.qty}
            onChange={(qty) => setQty(item.id, qty)}
            label={`Quantity for ${item.kind === 'product' ? item.name : item.title}`}
          />
          <div className="text-right">
            <p className="font-display text-[1.1rem] leading-none text-ink tabular-nums">
              {formatNaira(item.unitPrice * item.qty)}
            </p>
            {item.kind === 'custom' && (
              <Link
                to={`/design?${serializeDesign(item.config)}`}
                onClick={onNavigate}
                className="mt-1.5 inline-block text-[0.74rem] font-semibold text-clay underline decoration-clay/30 underline-offset-4 hover:decoration-clay"
              >
                Edit in Design Studio
              </Link>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
