import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { useBodyLock, useStore } from '../context/StoreContext';
import { formatNaira } from '../lib/utils';
import { BriefItemRow } from './BriefItemRow';

export function BriefDrawer() {
  const { briefOpen, setBriefOpen, items, count, subtotal, clearBrief, notify } = useStore();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useBodyLock(briefOpen);

  useEffect(() => {
    if (!briefOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setBriefOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [briefOpen, setBriefOpen]);

  if (!briefOpen) return null;

  const close = () => setBriefOpen(false);

  return (
    <div
      className="animate-fade fixed inset-0 z-[76] flex justify-end bg-ink/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Your brief"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <aside className="animate-drawer flex h-full w-full max-w-md flex-col bg-cream text-ink shadow-[-30px_0_80px_rgba(0,0,0,0.28)] sm:max-w-[460px]">
        <header className="flex flex-none items-start justify-between gap-4 border-b border-ink/10 px-6 py-5 sm:px-7">
          <div>
            <p className="eyebrow eyebrow-no-rule font-mono text-[0.66rem] tracking-[0.2em] text-clay uppercase">
              Your brief
            </p>
            <h2 className="mt-2 font-display text-[1.9rem] leading-none">
              {count === 0 ? 'Nothing here yet' : `${count} ${count === 1 ? 'piece' : 'pieces'} in mind`}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close brief"
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full border border-ink/12 text-ink/70 transition hover:bg-ink/6 hover:text-ink"
          >
            <X size={18} />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-ink/10 bg-bone/60 text-clay">
              <ShoppingBag size={28} strokeWidth={1.4} />
            </span>
            <h3 className="mt-6 font-display text-2xl">Start with a piece you love</h3>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
              Add pieces from the Collection or configure a custom size in the Design Studio. Your brief
              stays on this device until you send it to the studio.
            </p>
            <div className="mt-7 flex w-full max-w-xs flex-col gap-2.5">
              <Link to="/collection" onClick={close} className="btn btn-primary w-full">
                Explore the Collection <ArrowRight size={16} />
              </Link>
              <Link to="/design" onClick={close} className="btn btn-outline w-full">
                Open the Design Studio
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 sm:px-7">
              <ul className="divide-y divide-ink/10" data-testid="brief-items">
                {items.map((item) => (
                  <BriefItemRow key={item.id} item={item} onNavigate={close} />
                ))}
              </ul>
              <p className="mt-2 mb-4 rounded-2xl border border-ink/10 bg-bone/45 px-4 py-3 text-[0.78rem] leading-relaxed text-ink/60">
                Prices are indicative estimates for your chosen finishes and sizes. A designer will confirm
                a fixed quote after reviewing your brief and timber availability.
              </p>
            </div>

            <footer className="flex-none border-t border-ink/10 bg-cream px-6 pt-5 pb-6 sm:px-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.66rem] tracking-[0.18em] text-ink/50 uppercase">
                    Estimated subtotal
                  </p>
                  <p className="mt-1 font-display text-[2rem] leading-none tabular-nums" data-testid="brief-subtotal">
                    {formatNaira(subtotal)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    clearBrief();
                    notify('Brief cleared', 'info');
                  }}
                  className="inline-flex items-center gap-1.5 pb-1 text-[0.78rem] font-semibold text-ink/50 transition hover:text-clay"
                >
                  <Trash2 size={13} /> Clear
                </button>
              </div>
              <div className="mt-5 flex flex-col gap-2.5">
                <Link to="/commission" onClick={close} className="btn btn-clay w-full justify-between">
                  Continue to your brief <ArrowRight size={16} />
                </Link>
                <Link to="/contact" onClick={close} className="btn btn-outline w-full">
                  Book a consultation instead
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
