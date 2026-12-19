import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { cn, copyText } from '../lib/utils';

export function ShareRow({ title, dark = false }: { title: string; dark?: boolean }) {
  const { notify } = useStore();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // user cancelled or unsupported; fall back to copy
      }
    }
    const ok = await copyText(url);
    if (ok) {
      setCopied(true);
      notify('Link copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } else {
      notify('Could not copy the link — please copy it from the address bar', 'info');
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] font-semibold transition-colors',
        dark
          ? 'border-cream/20 text-cream/80 hover:border-cream/50 hover:text-cream'
          : 'border-ink/15 text-ink/70 hover:border-ink/40 hover:text-ink',
      )}
    >
      {copied ? <Check size={14} /> : <Link2 size={14} />}
      {copied ? 'Link copied' : 'Copy link'}
      <span className="sr-only"> — share {title}</span>
    </button>
  );
}
