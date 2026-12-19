import { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export type AccordionItem = { title: string; content: string };

export function Accordion({
  items,
  defaultOpen = 0,
  dark = false,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  dark?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={cn('divide-y', dark ? 'divide-cream/12' : 'divide-ink/12')}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `accordion-panel-${i}`;
        const buttonId = `accordion-button-${i}`;
        return (
          <div key={item.title}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className={cn(
                  'flex w-full items-center justify-between gap-6 py-5 text-left transition-colors',
                  dark ? 'text-cream hover:text-brass-light' : 'text-ink hover:text-clay',
                )}
              >
                <span className="font-display text-[1.18rem] leading-snug sm:text-[1.3rem]">
                  {item.title}
                </span>
                <span
                  className={cn(
                    'flex h-8 w-8 flex-none items-center justify-center rounded-full border transition-transform duration-300',
                    dark ? 'border-cream/20' : 'border-ink/15',
                    isOpen && 'rotate-45',
                  )}
                >
                  <Plus size={15} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className={cn(
                'pr-10 pb-6 text-[0.94rem] leading-relaxed',
                dark ? 'text-cream/65' : 'text-ink/68',
              )}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
