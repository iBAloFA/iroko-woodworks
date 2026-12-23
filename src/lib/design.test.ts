import { describe, expect, it } from 'vitest';
import {
  buildDesignSheet,
  configurableWoods,
  defaultDesign,
  designAddons,
  designAddonsFor,
  designPieces,
  designSeats,
  designSummaryLines,
  designTitle,
  finishTone,
  normalizeDesign,
  parseDesign,
  pieceById,
  priceDesign,
  serializeDesign,
  type DesignConfig,
} from './design';

describe('design studio model', () => {
  it('offers seven configurable pieces and a set of curated timbers', () => {
    expect(designPieces.map((p) => p.id)).toEqual([
      'dining-table',
      'coffee-table',
      'console',
      'shelving',
      'desk',
      'bench',
      'bed',
    ]);
    expect(configurableWoods.length).toBeGreaterThanOrEqual(4);
    expect(pieceById('dining-table').refWidth).toBe(200);
    expect(pieceById('shelving').refHeight).toBe(230);
  });

  it('builds valid defaults, presets and applicable add-ons per piece', () => {
    for (const piece of designPieces) {
      const config = defaultDesign(piece.id);
      expect(config.piece).toBe(piece.id);
      expect(config.width).toBe(piece.refWidth);
      expect(config.depth).toBe(piece.refDepth);
      expect(config.height).toBe(piece.refHeight);
      expect(config.detail).toBe(piece.details[0].id);
      expect(config.inscription).toBe('');
      expect(config.notes).toBe('');
      expect(config.qty).toBe(1);
      expect(piece.styles.some((s) => s.id === config.style)).toBe(true);
      expect(piece.edges.some((e) => e.id === config.edge)).toBe(true);
      expect(designAddonsFor(piece.id).length).toBeGreaterThan(0);
      expect(piece.presets.length).toBeGreaterThanOrEqual(3);
      for (const preset of piece.presets) {
        expect(preset.width).toBeGreaterThanOrEqual(piece.widthRange[0]);
        expect(preset.width).toBeLessThanOrEqual(piece.widthRange[1]);
        expect(preset.depth).toBeGreaterThanOrEqual(piece.depthRange[0]);
        expect(preset.depth).toBeLessThanOrEqual(piece.depthRange[1]);
        expect(preset.height).toBeGreaterThanOrEqual(piece.heightRange[0]);
        expect(preset.height).toBeLessThanOrEqual(piece.heightRange[1]);
      }
    }
  });

  it('normalizes untrusted input back into range with known options only', () => {
    const config = normalizeDesign({
      piece: 'console',
      width: 9999,
      depth: 1,
      height: 999,
      wood: 'not-a-wood',
      finish: 'gold-leaf' as never,
      style: 'nope',
      edge: 'nope',
      detail: 'nope',
      addons: ['brass-inlay', 'bogus', 'brass-inlay', 'shelf-lighting', 'soft-close'],
      inscription: '  For   the Adeyemis  ',
      notes: '  A drawer on the left.  ',
      qty: 999,
    });
    const piece = pieceById('console');
    expect(config.piece).toBe('console');
    expect(config.width).toBe(piece.widthRange[1]);
    expect(config.depth).toBe(piece.depthRange[0]);
    expect(config.height).toBe(piece.heightRange[1]);
    expect(config.wood).toBe('iroko');
    expect(config.finish).toBe('natural');
    expect(config.style).toBe(piece.styles[0].id);
    expect(config.edge).toBe(piece.edges[0].id);
    expect(config.detail).toBe(piece.details[0].id);
    expect(config.addons).toEqual(['brass-inlay', 'shelf-lighting', 'soft-close']);
    expect(config.inscription).toBe('For the Adeyemis');
    expect(config.notes).toBe('A drawer on the left.');
    expect(config.qty).toBe(20);
  });

  it('clamps inscription and notes to their limits', () => {
    const config = normalizeDesign({
      inscription: '12345678901234567890',
      notes: 'x'.repeat(500),
    });
    expect(config.inscription).toHaveLength(16);
    expect(config.notes).toHaveLength(360);
  });

  it('scopes add-ons to the pieces they make sense for', () => {
    expect(designAddons.map((a) => a.id)).toEqual([
      'brass-inlay',
      'soft-close',
      'cable-management',
      'shelf-lighting',
      'brass-feet',
      'felt-lining',
    ]);
    const diningIds = designAddonsFor('dining-table').map((a) => a.id);
    expect(diningIds).toContain('brass-inlay');
    expect(diningIds).toContain('cable-management');
    expect(diningIds).not.toContain('soft-close');
    expect(diningIds).not.toContain('shelf-lighting');

    const shelvingIds = designAddonsFor('shelving').map((a) => a.id);
    expect(shelvingIds).toEqual(['soft-close', 'cable-management', 'shelf-lighting', 'felt-lining']);

    const filtered = normalizeDesign({
      piece: 'dining-table',
      addons: ['soft-close', 'shelf-lighting', 'brass-inlay'],
    });
    expect(filtered.addons).toEqual(['brass-inlay']);
  });

  it('falls back to a dining table for garbage input', () => {
    expect(normalizeDesign(null)).toEqual(defaultDesign('dining-table'));
    expect(normalizeDesign({ piece: 'spaceship' as never }).piece).toBe('dining-table');
  });

  it('migrates legacy shelving configurations that used depth as height', () => {
    const legacy = normalizeDesign({
      piece: 'shelving',
      width: 260,
      depth: 270,
      wood: 'walnut',
      finish: 'smoked',
      style: 'timber',
      edge: 'square',
      addons: ['soft-close'],
      qty: 1,
    });
    expect(legacy.width).toBe(260);
    expect(legacy.depth).toBe(38);
    expect(legacy.height).toBe(270);
    expect(legacy.detail).toBe('drawers');
    expect(legacy.addons).toEqual(['soft-close']);

    const fromUrl = parseDesign(
      'piece=shelving&w=260&d=270&wood=walnut&finish=smoked&style=timber&edge=square&addons=soft-close',
    );
    expect(fromUrl).toEqual(legacy);
  });

  it('round-trips through URL serialization', () => {
    const config: DesignConfig = {
      piece: 'shelving',
      width: 260,
      depth: 42,
      height: 270,
      wood: configurableWoods[1].id,
      finish: 'smoked',
      style: pieceById('shelving').styles[1].id,
      edge: pieceById('shelving').edges[1].id,
      detail: 'cabinets',
      addons: ['soft-close', 'shelf-lighting'],
      inscription: 'For the Adeyemis',
      notes: 'Hide the cables.\nMatch the desk.',
      qty: 2,
    };
    const serialized = serializeDesign(config);
    expect(serialized).toContain('h=270');
    expect(serialized).toContain('detail=cabinets');
    expect(serialized).toContain('mark=For+the+Adeyemis');
    expect(parseDesign(serialized)).toEqual(config);
    expect(parseDesign(`?${serialized}`)).toEqual(config);
  });

  it('keeps default URLs short and omits unchanged options', () => {
    const base = defaultDesign('dining-table');
    const serialized = serializeDesign(base);
    const params = new URLSearchParams(serialized);
    expect(params.has('h')).toBe(false);
    expect(params.has('detail')).toBe(false);
    expect(params.has('qty')).toBe(false);
    expect(params.has('mark')).toBe(false);
    expect(params.has('notes')).toBe(false);
    expect(parseDesign(serialized)).toEqual(base);
  });

  it('prices pieces deterministically and scales with size, height, timber, finish and detail', () => {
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

    const butterfly = priceDesign({ ...base, detail: 'butterfly' });
    expect(butterfly.unit).toBeGreaterThan(basePrice.unit);

    const shelves = defaultDesign('shelving');
    const taller = priceDesign({ ...shelves, height: 300 });
    expect(taller.unit).toBeGreaterThan(priceDesign(shelves).unit);

    expect(priceDesign(base).unit).toBe(basePrice.unit);
  });

  it('adds fixed piece-scoped add-on prices and multiplies by quantity', () => {
    const base = defaultDesign('dining-table');
    const basePrice = priceDesign(base);
    const withAddon = priceDesign({ ...base, addons: ['brass-inlay'] });
    expect(withAddon.addonsTotal).toBe(85_000);
    expect(withAddon.unit).toBe(basePrice.unit + 85_000);

    const shelves = priceDesign({ ...defaultDesign('shelving'), addons: ['shelf-lighting', 'felt-lining'] });
    expect(shelves.addonsTotal).toBe(125_000);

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

    const shelves = defaultDesign('shelving');
    const tall = priceDesign({ ...shelves, height: 300 });
    expect(tall.weeksMin).toBe(priceDesign(shelves).weeksMin + 1);
  });

  it('describes a configuration for briefs and titles', () => {
    const config: DesignConfig = {
      ...defaultDesign('dining-table'),
      width: 240,
      depth: 100,
      finish: 'smoked',
      detail: 'butterfly',
      inscription: 'For the Adeyemis',
      notes: 'Match the window bench.',
    };
    expect(designTitle(config)).toContain('240w × 100d × 76h');
    expect(designTitle(config)).toContain('Smoked');
    const lines = designSummaryLines(config);
    expect(lines.find((l) => l.label === 'Dimensions')?.value).toBe('240 cm W × 100 cm D × 76 cm H');
    expect(lines.find((l) => l.label === 'Tabletop')?.value).toBe('Butterfly leaf');
    expect(lines.find((l) => l.label === 'Inscription')?.value).toBe('“For the Adeyemis”');
    expect(lines.find((l) => l.label === 'Bespoke notes')?.value).toBe('Match the window bench.');
    expect(lines.find((l) => l.label === 'Add-ons')?.value).toBe('None');

    const shelves = designSummaryLines({
      ...defaultDesign('shelving'),
      addons: ['soft-close', 'shelf-lighting'],
    });
    expect(shelves.find((l) => l.label === 'Dimensions')?.value).toContain('× 230 cm H');
    expect(shelves.find((l) => l.label === 'Shelf edge')).toBeTruthy();
    expect(shelves.find((l) => l.label === 'Lower storage')?.value).toBe('Closed drawers');
    expect(shelves.find((l) => l.label === 'Add-ons')?.value).toBe(
      'Soft-close hardware, Warm shelf lighting',
    );
  });

  it('estimates seating for dining tables and benches', () => {
    expect(designSeats({ ...defaultDesign('dining-table'), width: 160 })).toBe(4);
    expect(designSeats({ ...defaultDesign('dining-table'), width: 200 })).toBe(6);
    expect(designSeats({ ...defaultDesign('dining-table'), width: 240 })).toBe(8);
    expect(designSeats({ ...defaultDesign('dining-table'), width: 300 })).toBe(10);
    expect(designSeats({ ...defaultDesign('bench'), width: 140 })).toBe(3);
    expect(designSeats(defaultDesign('console'))).toBeNull();
  });

  it('builds a downloadable design sheet', () => {
    const config = { ...defaultDesign('desk'), detail: 'drawer', inscription: 'Studio No. 4' };
    const sheet = buildDesignSheet(config);
    expect(sheet).toContain('IROKO WOODWORKS — DESIGN STUDIO SHEET');
    expect(sheet).toContain('Custom Desk');
    expect(sheet).toContain('Drawer layout: Single drawer');
    expect(sheet).toContain('Inscription: “Studio No. 4”');
    expect(sheet).toContain('Unit estimate:');
    expect(sheet).toContain('Lead time:');
  });

  it('derives preview tones that change with finish', () => {
    const natural = finishTone('iroko', 'natural');
    const charcoal = finishTone('iroko', 'charcoal');
    expect(natural).toHaveLength(3);
    expect(charcoal).not.toEqual(natural);
    expect(finishTone('walnut', 'whitewash')).not.toEqual(finishTone('walnut', 'natural'));
  });
});
