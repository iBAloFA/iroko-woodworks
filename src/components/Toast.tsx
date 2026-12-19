import { Check, Info, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4"
      aria-live="polite"
      aria-atomic="true"
    >
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="animate-toast pointer-events-auto flex max-w-md items-center gap-3 rounded-full border border-cream/10 bg-ink py-3 pr-3 pl-4 text-cream shadow-[0_18px_50px_rgba(0,0,0,0.35)]"
        >
          <span
            className={`flex h-7 w-7 flex-none items-center justify-center rounded-full ${
              toast.tone === 'success' ? 'bg-brass text-ink' : 'bg-cream/15 text-cream'
            }`}
          >
            {toast.tone === 'success' ? <Check size={15} strokeWidth={2.5} /> : <Info size={15} />}
          </span>
          <p className="text-[0.84rem] leading-snug font-medium text-cream/95">{toast.message}</p>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="ml-1 flex h-7 w-7 flex-none items-center justify-center rounded-full text-cream/60 transition hover:bg-cream/10 hover:text-cream"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
