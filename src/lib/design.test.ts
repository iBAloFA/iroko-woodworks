import { describe, expect, it } from 'vitest';
import {
  configurableWoods,
  defaultDesign,
  designPieces,
  designTitle,
  designSummaryLines,
  finishTone,
  normalizeDesign,
  parseDesign,
  pieceById,
  priceDesign,
  serializeDesign,
  type DesignConfig,
} from './design';

describe('design studio model', () => {
  it('offers four configurable pieces and a set of curated timbers', () => {
    expect(designPieces.map((p) => p.id)).toEqual(['dining-table', 'coffee-table', 'console', 'shelving']);
    expect(configurableWoods.length).toBeGreaterThanOrEqual(4);
    expect(pieceById('dining-table').refWidth).toBe(200);
  });

  it('builds valid defaults per piece', () => {
    for (const piece of designPieces) {
      const config = defaultDesign(piece.id);
      expect(config.piece).toBe(piece.id);
      expect(config.width).toBe(piece.refWidth);
      expect(config.depth).toBe(piece.refDepth);
      expect(config.qty).toBe(1);
      expect(piece.styles.some((s) => s.id === config.style)).toBe(true);
      expect(piece.edges.some((e) => e.id === config.edge)).toBe(true);
    }
  });

  it('normalizes untrusted input back into range with known options only', () => {
    const config = normalizeDesign({
      piece: 'console',
      width: 9999,
      depth: 1,
      wood: 'not-a-wood',
      finish: 'gold-leaf' as never,
      style: 'nope',
      edge: 'nope',
      addons: ['brass-inlay', 'bogus', 'brass-inlay'],
      qty: 999,
    });
    const piece = pieceById('console');
    expect(config.piece).toBe('console');
    expect(config.width).toBe(piece.widthRange[1]);
    expect(config.depth).toBe(piece.depthRange[0]);
    expect(config.wood).toBe('iroko');
    expect(config.finish).toBe('natural');
    expect(config.style).toBe(piece.styles[0].id);
    expect(config.edge).toBe(piece.edges[0].id);
    expect(config.addons).toEqual(['brass-inlay']);
    expect(config.qty).toBe(20);
  });

  it('falls back to a dining table for garbage input', () => {
    expect(normalizeDesign(null)).toEqual(defaultDesign('dining-table'));
    expect(normalizeDesign({ piece: 'spaceship' as never }).piece).toBe('dining-table');
  });

  it('round-trips through URL serialization', () => {
    const config: DesignConfig = {
      piece: 'shelving',
      width: 260,
      depth: 270,
      wood: configurableWoods[1].id,
      finish: 'smoked',
      style: pieceById('shelving').styles[1].id,
      edge: pieceById('shelving').edges[0].id,
      addons: ['soft-close', 'brass-inlay'],
      qty: 2,
    };
    const serialized = serializeDesign(config);
    expect(parseDesign(serialized)).toEqual(config);
    expect(parseDesign(`?${serialized}`)).toEqual(config);
  });

  it('prices pieces deterministically and scales with size, timber and finish', () => {
    const base = defaultDesign('dining-table');
    const basePrice = priceDesign(base);

    const bigger = priceDesign({ ...base, width: 300, depth: 110 });
    expect(bigger.unit).toBeGreaterThan(basePrice.unit);

    const sortedWoods = [...configurableWoods].sort((a, b) => a.priceMultiplier - b.priceMultiplier);
    const cheapest = priceDesign({ ...base, wood: sortedWoods[0].id });
    const priciest = priceDesign({ ...base, wood: sortedWoods[sortedWoods.length - 1].id });
    expect(priciest.unit).toBeGreaterThanOrEqual(cheapest.unit);

    const charcoal = priceDesign({ ...base, finish: 'charcoal' });
    expect(charcoal.unit).toBeGreaterThan(basePrice.unit);

    expect(priceDesign(base).unit).toBe(basePrice.unit);
  });

  it('adds fixed add-on prices and multiplies by quantity', () => {
    const base = defaultDesign('dining-table');
    const basePrice = priceDesign(base);
    const withAddon = priceDesign({ ...base, addons: ['brass-inlay'] });
    expect(withAddon.addonsTotal).toBe(85_000);
    expect(withAddon.unit).toBe(basePrice.unit + 85_000);

    const two = priceDesign({ ...base, qty: 2 });
    expect(two.total).toBe(two.unit * 2);
    expect(two.low).toBeLessThan(two.unit);
    expect(two.high).toBeGreaterThan(two.unit);
  });

  it('rounds estimates to 5,000 naira and extends lead time for very large pieces', () => {
    const config = defaultDesign('dining-table');
    const normal = priceDesign(config);
    expect(normal.unit % 5000).toBe(0);
    expect(normal.weeksMin).toBe(5);

    const huge = priceDesign({ ...config, width: 340 });
    expect(huge.weeksMin).toBe(normal.weeksMin + 1);
    expect(huge.weeksMax).toBe(normal.weeksMax + 1);
  });

  it('describes a configuration for briefs and titles', () => {
    const config: DesignConfig = { ...defaultDesign('dining-table'), width: 240, depth: 100, finish: 'smoked' };
    expect(designTitle(config)).toContain('240w × 100d');
    expect(designTitle(config)).toContain('Smoked');
    const lines = designSummaryLines(config);
    expect(lines.find((l) => l.label === 'Dimensions')?.value).toBe('240 cm W × 100 cm D');
    expect(lines.find((l) => l.label === 'Add-ons')?.value).toBe('None');

    const shelves = designSummaryLines({ ...defaultDesign('shelving'), addons: ['soft-close'] });
    expect(shelves.find((l) => l.label === 'Dimensions')?.value).toContain('cm H');
    expect(shelves.find((l) => l.label === 'Shelf edge')).toBeTruthy();
    expect(shelves.find((l) => l.label === 'Add-ons')?.value).toBe('Soft-close hardware');
  });

  it('derives preview tones that change with finish', () => {
    const natural = finishTone('iroko', 'natural');
    const charcoal = finishTone('iroko', 'charcoal');
    expect(natural).toHaveLength(3);
    expect(charcoal).not.toEqual(natural);
    expect(finishTone('walnut', 'whitewash')).not.toEqual(finishTone('walnut', 'natural'));
  });
});
