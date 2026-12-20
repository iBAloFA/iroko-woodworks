import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { cn, asset } from '../lib/utils';
import { Reveal } from './Reveal';

const numberWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

export function WoodLibrary({ dark = false }: { dark?: boolean }) {
  const { content } = useContent();
  const woods = content.woods;
  const [activeId, setActiveId] = useState(woods[0]?.id ?? 'iroko');
  const wood = woods.find((w) => w.id === activeId) ?? woods[0];
  const idx = woods.findIndex((w) => w.id === wood.id);

  return (
    <div id="wood-library" className={cn('scroll-mt-32', dark ? 'text-cream' : 'text-ink')}>
      <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <Reveal>
          <div className="flex items-center justify-between gap-4">
            <p className={cn('eyebrow', dark ? 'text-brass-light' : 'text-clay')}>The Wood Library</p>
            <p className={cn('font-mono text-[0.68rem] tracking-[0.16em]', dark ? 'text-cream/45' : 'text-ink/45')}>
              {String(idx + 1).padStart(2, '0')} / {String(woods.length).padStart(2, '0')}
            </p>
          </div>
          <h2
            className={cn(
              'mt-5 max-w-[12ch] text-[clamp(2.3rem,4.6vw,3.9rem)]',
              dark ? 'text-cream' : 'text-ink',
            )}
          >
            {numberWords[woods.length] ?? woods.length} timbers.{' '}
            <em className={cn('accent-italic', dark && 'text-brass-light')}>One honest palette.</em>
          </h2>
          <p className={cn('mt-5 max-w-md text-[0.96rem] leading-relaxed', dark ? 'text-cream/65' : 'text-ink/65')}>
            Tap a timber to see its tone, character and where we like to use it. Every species can be
            viewed and handled at the workshop — or mailed to you as a sample box.
          </p>

          <div
            className={cn(
              'mt-8 divide-y rounded-2xl border',
              dark ? 'divide-cream/10 border-cream/12' : 'divide-ink/10 border-ink/12',
            )}
            role="tablist"
            aria-label="Wood species"
            aria-orientation="vertical"
          >
            {woods.map((w) => {
              const isActive = w.id === wood.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="tab"
                  id={`wood-tab-${w.id}`}
                  aria-selected={isActive}
                  aria-controls="wood-panel"
                  onClick={() => setActiveId(w.id)}
                  className={cn(
                    'flex w-full items-center gap-4 px-4 py-3.5 text-left transition-colors sm:px-5',
                    isActive
                      ? dark
                        ? 'bg-cream/8'
                        : 'bg-bone/60'
                      : dark
                        ? 'hover:bg-cream/4'
                        : 'hover:bg-ink/3',
                  )}
                >
                  <span
                    className={cn(
                      'h-9 w-9 flex-none rounded-full border shadow-inner',
                      dark ? 'border-cream/20' : 'border-ink/15',
                    )}
                    style={{
                      background: `linear-gradient(135deg, ${w.tone[0]} 0%, ${w.tone[1]} 55%, ${w.tone[2]} 100%)`,
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.12rem] leading-tight">{w.name}</span>
                    <span
                      className={cn(
                        'mt-0.5 block truncate font-mono text-[0.64rem] tracking-[0.1em] uppercase',
                        dark ? 'text-cream/45' : 'text-ink/45',
                      )}
                    >
                      {w.origin}
                    </span>
                  </span>
                  {isActive && (
                    <Check size={16} className={dark ? 'text-brass-light' : 'text-clay'} />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div
            id="wood-panel"
            role="tabpanel"
            aria-labelledby={`wood-tab-${wood.id}`}
            className={cn(
              'flex h-full flex-col overflow-hidden rounded-[1.75rem] border',
              dark ? 'border-cream/12 bg-ink-soft' : 'border-ink/10 bg-[#fbf8f2]',
            )}
          >
            <div
              className="relative h-44 overflow-hidden sm:h-52"
              style={{
                background: `linear-gradient(120deg, ${wood.tone[0]} 0%, ${wood.tone[1]} 52%, ${wood.tone[2]} 100%)`,
              }}
            >
              {wood.image && (
                <img
                  src={asset(wood.image)}
                  alt={`${wood.name} timber`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 opacity-25 mix-blend-overlay [background-image:repeating-linear-gradient(95deg,transparent_0,transparent_13px,rgba(0,0,0,0.5)_14px,transparent_15px,transparent_27px)]" />
              <p className="absolute right-5 bottom-3 max-w-[60%] text-right font-display text-[clamp(1.4rem,3vw,2rem)] leading-none text-white/90 italic drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
                {wood.botanical}
              </p>
              <span className="absolute top-4 left-4 rounded-full bg-ink/55 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-cream uppercase backdrop-blur">
                {wood.configurator ? 'In the Design Studio' : 'On request'}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className={cn('font-display text-[2rem] leading-none', dark ? 'text-cream' : 'text-ink')}>
                    {wood.name}
                  </h3>
                  <p
                    className={cn(
                      'mt-2 font-display text-[1.05rem] italic',
                      dark ? 'text-brass-light' : 'text-clay',
                    )}
                  >
                    {wood.character}
                  </p>
                </div>
                <div className="flex gap-1.5" aria-label="Tone swatches">
                  {wood.tone.map((tone, i) => (
                    <span
                      key={tone}
                      title={`${['Light', 'Mid', 'Deep'][i]} tone ${tone}`}
                      className={cn(
                        'h-8 w-8 rounded-full border',
                        dark ? 'border-cream/20' : 'border-ink/15',
                      )}
                      style={{ background: tone }}
                    />
                  ))}
                </div>
              </div>

              <p
                className={cn(
                  'mt-5 text-[0.94rem] leading-relaxed',
                  dark ? 'text-cream/70' : 'text-ink/70',
                )}
              >
                {wood.description}
              </p>

              <dl
                className={cn(
                  'mt-6 grid gap-x-6 gap-y-4 border-t pt-5 sm:grid-cols-2',
                  dark ? 'border-cream/10' : 'border-ink/10',
                )}
              >
                {[
                  { label: 'Origin', value: wood.origin },
                  { label: 'Janka hardness', value: wood.janka },
                  { label: 'Best for', value: wood.bestFor },
                  { label: 'Signature finish', value: wood.finish },
                ].map((row) => (
                  <div key={row.label}>
                    <dt
                      className={cn(
                        'font-mono text-[0.62rem] tracking-[0.18em] uppercase',
                        dark ? 'text-brass-light/80' : 'text-clay',
                      )}
                    >
                      {row.label}
                    </dt>
                    <dd
                      className={cn(
                        'mt-1 text-[0.86rem] leading-relaxed',
                        dark ? 'text-cream/85' : 'text-ink/85',
                      )}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div
                className={cn(
                  'mt-7 flex flex-wrap items-center justify-between gap-4 border-t pt-5',
                  dark ? 'border-cream/10' : 'border-ink/10',
                )}
              >
                <p className={cn('max-w-xs text-[0.82rem] leading-relaxed', dark ? 'text-cream/55' : 'text-ink/55')}>
                  Timber adjustment on made-to-order prices:{' '}
                  <span className={cn('font-semibold', dark ? 'text-cream' : 'text-ink')}>
                    ×{wood.priceMultiplier.toFixed(2)}
                  </span>
                </p>
                {wood.configurator ? (
                  <Link
                    to={`/design?wood=${wood.id}`}
                    className={cn('btn btn-sm', dark ? 'btn-light' : 'btn-primary')}
                  >
                    Configure in {wood.name} <ArrowUpRight size={14} />
                  </Link>
                ) : (
                  <Link to="/contact" className={cn('btn btn-sm', dark ? 'btn-brass-outline' : 'btn-outline')}>
                    Ask about {wood.name} <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
