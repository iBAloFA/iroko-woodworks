import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Link2,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { DesignPreview } from '../components/DesignPreview';
import { QtyStepper } from '../components/BriefItemRow';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { useStore } from '../context/StoreContext';
import type { Wood } from '../data/woods';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  configurableWoodsFrom,
  defaultDesign,
  designAddons,
  designAddonPrices,
  designFinishes,
  finishTone,
  normalizeDesign,
  parseDesign,
  pieceById,
  designPieces,
  priceDesign,
  serializeDesign,
  type DesignConfig,
  type DesignFinishId,
  type DesignPieceId,
} from '../lib/design';
import { cn, copyText, formatNaira } from '../lib/utils';

const DESIGN_STORAGE_KEY = 'iroko.design.v1';

const initialConfig = (woodList: Wood[]): DesignConfig => {
  const qs = window.location.search.replace(/^\?/, '');
  if (qs) return parseDesign(qs, woodList);
  try {
    const stored = window.localStorage.getItem(DESIGN_STORAGE_KEY);
    if (stored) return normalizeDesign(JSON.parse(stored) as Partial<DesignConfig>, woodList);
  } catch {
    // ignore corrupt storage
  }
  return defaultDesign('dining-table', woodList);
};

export function DesignStudioPage() {
  usePageMeta(
    'Design Studio',
    'Configure a made-to-measure dining table, coffee table, console or shelving wall in solid timber — live preview, indicative pricing and lead time.',
  );
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();
  const { addCustom, notify, setBriefOpen, count } = useStore();
  const { content } = useContent();
  const woods = content.woods;
  const configurableWoods = useMemo(() => {
    const selectable = configurableWoodsFrom(woods);
    return selectable.length ? selectable : woods;
  }, [woods]);
  const [config, setConfig] = useState<DesignConfig>(() => initialConfig(woods));

  const piece = pieceById(config.piece);
  const wood = configurableWoods.find((w) => w.id === config.wood) ?? configurableWoods[0];
  const finish = designFinishes.find((f) => f.id === config.finish) ?? designFinishes[0];
  const style = piece.styles.find((s) => s.id === config.style) ?? piece.styles[0];
  const edge = piece.edges.find((e) => e.id === config.edge) ?? piece.edges[0];
  const price = useMemo(() => priceDesign(config, woods), [config, woods]);
  const serialized = serializeDesign(config);

  useEffect(() => {
    const current = new URLSearchParams(window.location.search);
    if (current.toString() !== serialized) {
      setSearchParams(new URLSearchParams(serialized), { replace: true });
    }
    try {
      window.localStorage.setItem(DESIGN_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore storage failures
    }
  }, [serialized, config, setSearchParams]);

  useEffect(() => {
    setConfig((current) => normalizeDesign(current, woods));
  }, [woods]);

  useEffect(() => {
    const qs = location.search.replace(/^\?/, '');
    if (qs && qs !== serialized) {
      const parsed = parseDesign(qs, woods);
      if (serializeDesign(parsed) !== serialized) setConfig(parsed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  const patch = (partial: Partial<DesignConfig>) => setConfig((c) => normalizeDesign({ ...c, ...partial }, woods));

  const changePiece = (pieceId: DesignPieceId) => {
    const def = pieceById(pieceId);
    setConfig((c) => ({
      ...c,
      piece: pieceId,
      width: def.refWidth,
      depth: def.refDepth,
      style: def.styles[0].id,
      edge: def.edges[0].id,
    }));
  };

  const toggleAddon = (id: string) => {
    setConfig((c) => ({
      ...c,
      addons: c.addons.includes(id) ? c.addons.filter((a) => a !== id) : [...c.addons, id],
    }));
  };

  const handleAdd = () => {
    addCustom(config);
    notify(`Custom ${piece.shortName.toLowerCase()} added to your brief`);
  };

  return (
    <>
      {/* Head */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-10 md:pt-14 md:pb-12">
        <div
          aria-hidden="true"
          className="ring-wood pointer-events-none absolute -top-28 right-[-8%] h-[380px] w-[380px] rounded-full opacity-60"
        />
        <div className="wrap relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
              <Link to="/" className="hover:text-clay">Home</Link>
              <span className="mx-2.5" aria-hidden="true">/</span>
              <span className="text-ink/75">Design Studio</span>
            </nav>
            <p className="eyebrow mt-6 text-clay">Design Studio</p>
            <h1 className="mt-4 text-[clamp(2.5rem,5.4vw,4.4rem)]">
              Made to measure, <em className="accent-italic">right in your browser.</em>
            </h1>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
              Configure a piece in real time. Your choices update the drawing, the indicative price and the
              lead time as you go — then add it to your brief and we take it from there.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-outline btn-sm">
              Order a sample box
            </Link>
            {count > 0 && (
              <button type="button" onClick={() => setBriefOpen(true)} className="btn btn-primary btn-sm">
                <ShoppingBag size={14} /> Review brief ({count})
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="bg-cream py-10 md:py-14">
        <div className="wrap grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-10">
          {/* Preview + price */}
          <div className="lg:sticky lg:top-[128px]">
            <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-[#f7f2e9] shadow-[0_24px_70px_rgba(23,19,15,0.08)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-3.5 sm:px-6">
                <p className="font-mono text-[0.64rem] tracking-[0.16em] text-ink/50 uppercase">
                  Live preview · front elevation
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-ink/6 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.08em] text-ink/70 uppercase">
                    {wood.name}
                  </span>
                  <span className="rounded-full bg-ink/6 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.08em] text-ink/70 uppercase">
                    {finish.label}
                  </span>
                  <span className="rounded-full bg-ink/6 px-2.5 py-1 font-mono text-[0.62rem] tracking-[0.08em] text-ink/70 uppercase">
                    {style.label}
                  </span>
                </div>
              </div>
              <div className="px-3 pt-4 pb-2 sm:px-5">
                <DesignPreview config={config} />
              </div>
            </div>

            <div className="mt-5 rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-7" data-testid="design-summary">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.64rem] tracking-[0.16em] text-ink/50 uppercase">
                    Indicative estimate · {config.qty > 1 ? `${config.qty} pieces` : 'per piece'}
                  </p>
                  <p className="mt-1.5 font-display text-[clamp(2.2rem,4vw,2.9rem)] leading-none tabular-nums" data-testid="design-total">
                    {formatNaira(price.total)}
                  </p>
                  <p className="mt-2 text-[0.82rem] text-ink/55">
                    Typical range {formatNaira(price.low)} – {formatNaira(price.high)} per piece
                    {config.qty > 1 && <> · {formatNaira(price.unit)} each</>}
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/12 bg-cream px-4 py-3 text-right">
                  <p className="font-mono text-[0.6rem] tracking-[0.14em] text-ink/45 uppercase">Lead time</p>
                  <p className="mt-1 font-display text-[1.5rem] leading-none">
                    {price.weeksMin}–{price.weeksMax} <span className="text-[0.9rem] text-ink/55">wks</span>
                  </p>
                </div>
              </div>

              <details className="group mt-5 rounded-2xl border border-ink/10 bg-cream px-4 py-3 open:pb-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[0.82rem] font-semibold text-ink/75 transition hover:text-ink">
                  How this estimate is calculated
                  <span className="font-mono text-[0.62rem] tracking-[0.1em] text-ink/40 uppercase group-open:hidden">
                    Show
                  </span>
                  <span className="hidden font-mono text-[0.62rem] tracking-[0.1em] text-ink/40 uppercase group-open:inline">
                    Hide
                  </span>
                </summary>
                <ul className="mt-3 space-y-1.5 border-t border-ink/10 pt-3 font-mono text-[0.72rem] text-ink/65">
                  <li className="flex justify-between gap-4">
                    <span>{piece.name} base</span>
                    <span className="tabular-nums">{formatNaira(piece.basePrice)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Size factor ({config.width} × {config.depth} cm)</span>
                    <span className="tabular-nums">×{price.sizeFactor.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Timber · {wood.name}</span>
                    <span className="tabular-nums">×{wood.priceMultiplier.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Finish · {finish.label}</span>
                    <span className="tabular-nums">×{finish.multiplier.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Frame · {style.label}</span>
                    <span className="tabular-nums">×{style.multiplier.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Edge · {edge.label}</span>
                    <span className="tabular-nums">×{edge.multiplier.toFixed(2)}</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Add-ons</span>
                    <span className="tabular-nums">+{formatNaira(price.addonsTotal)}</span>
                  </li>
                  <li className="flex justify-between gap-4 border-t border-ink/10 pt-2 font-semibold text-ink">
                    <span>Unit estimate (rounded)</span>
                    <span className="tabular-nums">{formatNaira(price.unit)}</span>
                  </li>
                </ul>
                <p className="mt-3 text-[0.76rem] leading-relaxed text-ink/55">
                  Indicative estimates carry a ±6% tolerance for timber yield, grain selection and joinery
                  complexity. We confirm a fixed quote in your written proposal.
                </p>
              </details>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <QtyStepper qty={config.qty} onChange={(qty) => patch({ qty })} label="Quantity" />
                <button type="button" onClick={handleAdd} className="btn btn-clay btn-lg flex-1" data-testid="design-add">
                  Add to brief · {formatNaira(price.total)} <ArrowRight size={16} />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem]">
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await copyText(window.location.href);
                    notify(ok ? 'Design link copied — share it or come back to it later' : 'Could not copy the link', ok ? 'success' : 'info');
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink/70 transition hover:text-clay"
                >
                  <Link2 size={14} /> Copy design link
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfig(defaultDesign('dining-table', woods));
                    notify('Design reset to the standard dining table', 'info');
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-ink/70 transition hover:text-clay"
                >
                  <RotateCcw size={14} /> Reset design
                </button>
                <span className="inline-flex items-center gap-1.5 text-ink/50">
                  <ShieldCheck size={14} className="text-clay" /> Saved on this device
                </span>
              </div>
            </div>
          </div>

          {/* Configurator */}
          <div className="space-y-6">
            {/* 01 Piece */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[1.55rem]">
                  <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">01</span>
                  The piece
                </h2>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/40 uppercase">Choose one</span>
              </div>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2" role="group" aria-label="Piece type">
                {designPieces.map((p) => {
                  const active = p.id === config.piece;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => changePiece(p.id)}
                      aria-pressed={active}
                      className={cn(
                        'rounded-2xl border px-4 py-3.5 text-left transition-all',
                        active
                          ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--clay)]'
                          : 'border-ink/12 bg-cream hover:border-ink/35',
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="font-display text-[1.2rem] leading-tight">{p.name}</span>
                        {active && <Check size={15} className="flex-none text-clay" />}
                      </span>
                      <span className="mt-1 block text-[0.78rem] leading-snug text-ink/55">{p.blurb}</span>
                      <span className="mt-2 block font-mono text-[0.66rem] tracking-[0.06em] text-ink/50">
                        from {formatNaira(p.basePrice)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* 02 Size */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[1.55rem]">
                  <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">02</span>
                  Size
                </h2>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/40 uppercase">{piece.fixedNote}</span>
              </div>

              <div className="mt-5 space-y-6">
                <div>
                  <div className="flex items-end justify-between gap-4">
                    <label htmlFor="design-width" className="field-label !mb-0">
                      Width
                    </label>
                    <output htmlFor="design-width" className="font-display text-[1.5rem] leading-none tabular-nums">
                      {config.width} <span className="text-[0.85rem] text-ink/50">cm</span>
                    </output>
                  </div>
                  <input
                    id="design-width"
                    type="range"
                    min={piece.widthRange[0]}
                    max={piece.widthRange[1]}
                    step={piece.widthStep}
                    value={config.width}
                    onChange={(event) => patch({ width: Number(event.target.value) })}
                    className="mt-3 w-full"
                    aria-valuetext={`${config.width} centimetres`}
                  />
                  <div className="mt-1 flex justify-between font-mono text-[0.66rem] text-ink/45">
                    <span>{piece.widthRange[0]} cm</span>
                    <span>{piece.widthRange[1]} cm</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-end justify-between gap-4">
                    <label htmlFor="design-depth" className="field-label !mb-0">
                      {piece.depthLabel}
                    </label>
                    <output htmlFor="design-depth" className="font-display text-[1.5rem] leading-none tabular-nums">
                      {config.depth} <span className="text-[0.85rem] text-ink/50">cm</span>
                    </output>
                  </div>
                  <input
                    id="design-depth"
                    type="range"
                    min={piece.depthRange[0]}
                    max={piece.depthRange[1]}
                    step={piece.depthStep}
                    value={config.depth}
                    onChange={(event) => patch({ depth: Number(event.target.value) })}
                    className="mt-3 w-full"
                    aria-valuetext={`${config.depth} centimetres`}
                  />
                  <div className="mt-1 flex justify-between font-mono text-[0.66rem] text-ink/45">
                    <span>{piece.depthRange[0]} cm</span>
                    <span>{piece.depthRange[1]} cm</span>
                  </div>
                </div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[0.8rem] text-ink/55">
                <Ruler size={14} className="text-clay" /> Every centimetre changes the timber yield — and the estimate
                above updates with you.
              </p>
            </Reveal>

            {/* 03 Timber */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[1.55rem]">
                  <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">03</span>
                  Timber
                </h2>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/40 uppercase">{wood.botanical}</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3" role="group" aria-label="Timber species">
                {configurableWoods.map((w) => {
                  const active = w.id === config.wood;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => patch({ wood: w.id })}
                      aria-pressed={active}
                      className={cn(
                        'rounded-2xl border p-3 text-left transition-all',
                        active
                          ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--clay)]'
                          : 'border-ink/12 bg-cream hover:border-ink/35',
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span
                          className="h-8 w-8 flex-none rounded-full border border-ink/15"
                          style={{
                            background: `linear-gradient(135deg, ${w.tone[0]}, ${w.tone[1]} 58%, ${w.tone[2]})`,
                          }}
                        />
                        {active && <Check size={14} className="flex-none text-clay" />}
                      </span>
                      <span className="mt-2.5 block text-[0.86rem] leading-tight font-semibold text-ink">{w.name}</span>
                      <span className="mt-0.5 block font-mono text-[0.64rem] text-ink/50">
                        ×{w.priceMultiplier.toFixed(2)} · {w.janka}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* 04 Finish */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[1.55rem]">
                  <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">04</span>
                  Finish
                </h2>
                <span className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/40 uppercase">{finish.label}</span>
              </div>
              <div className="mt-4 grid gap-2.5 sm:grid-cols-2" role="group" aria-label="Finish">
                {designFinishes.map((f) => {
                  const active = f.id === config.finish;
                  const tone = finishTone(config.wood, f.id as DesignFinishId);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => patch({ finish: f.id })}
                      aria-pressed={active}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border p-3 text-left transition-all',
                        active
                          ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--clay)]'
                          : 'border-ink/12 bg-cream hover:border-ink/35',
                      )}
                    >
                      <span
                        className="h-12 w-12 flex-none rounded-xl border border-ink/12 shadow-inner"
                        style={{ background: `linear-gradient(135deg, ${tone[0]}, ${tone[1]} 55%, ${tone[2]})` }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-[0.88rem] font-semibold text-ink">{f.label}</span>
                          {active ? (
                            <Check size={14} className="flex-none text-clay" />
                          ) : (
                            <span className="font-mono text-[0.62rem] text-ink/45">×{f.multiplier.toFixed(2)}</span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-[0.74rem] leading-snug text-ink/55">{f.note}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* 05 Frame & edge */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <h2 className="font-display text-[1.55rem]">
                <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">05</span>
                {config.piece === 'shelving' ? 'Frame & shelf edge' : 'Base & edge'}
              </h2>

              <div className="mt-4">
                <p className="field-label">{config.piece === 'shelving' ? 'Frame style' : 'Legs / base'}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Frame or base style">
                  {piece.styles.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="chip"
                      aria-pressed={s.id === config.style}
                      onClick={() => patch({ style: s.id })}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/55">{style.note}</p>
              </div>

              <div className="mt-5">
                <p className="field-label">{config.piece === 'shelving' ? 'Shelf edge' : 'Edge profile'}</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Edge profile">
                  {piece.edges.map((e) => (
                    <button
                      key={e.id}
                      type="button"
                      className="chip"
                      aria-pressed={e.id === config.edge}
                      onClick={() => patch({ edge: e.id })}
                    >
                      {e.label}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-ink/55">{edge.note}</p>
              </div>
            </Reveal>

            {/* 06 Details */}
            <Reveal className="rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-7">
              <h2 className="font-display text-[1.55rem]">
                <span className="mr-2 font-mono text-[0.7rem] tracking-[0.14em] text-clay">06</span>
                Finishing touches
              </h2>
              <div className="mt-4 space-y-2.5">
                {designAddons.map((addon) => {
                  const active = config.addons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={active}
                      className={cn(
                        'flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-all',
                        active
                          ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--clay)]'
                          : 'border-ink/12 bg-cream hover:border-ink/35',
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-6 w-6 flex-none items-center justify-center rounded-md border transition',
                          active ? 'border-clay bg-clay text-cream' : 'border-ink/25 bg-cream text-transparent',
                        )}
                      >
                        <Check size={13} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.9rem] font-semibold text-ink">{addon.label}</span>
                        <span className="mt-0.5 block text-[0.78rem] leading-snug text-ink/55">{addon.note}</span>
                      </span>
                      <span className="flex-none font-mono text-[0.72rem] text-ink/60">
                        +{formatNaira(designAddonPrices[addon.id])}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-[0.8rem] leading-relaxed text-ink/55">
                Add-ons are priced per piece. Anything else — a particular drawer layout, a bespoke carving,
                a matching bench — goes in the notes of your brief.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Next step */}
        <div className="wrap mt-14">
          <Reveal className="flex flex-col items-start gap-5 rounded-[2rem] bg-ink px-6 py-9 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div>
              <p className="font-mono text-[0.64rem] tracking-[0.18em] text-brass-light uppercase">Happy with your design?</p>
              <p className="mt-2 max-w-xl font-display text-[1.7rem] leading-tight">
                Add it to your brief and we’ll come back with drawings, samples and a fixed quote.
              </p>
            </div>
            <div className="flex flex-none flex-wrap gap-3">
              <button type="button" onClick={handleAdd} className="btn btn-light">
                Add to brief <ArrowRight size={15} />
              </button>
              <Link to="/contact" className="btn btn-brass-outline">
                Book a consultation <ArrowUpRight size={15} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
