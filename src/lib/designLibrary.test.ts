import { beforeEach, describe, expect, it } from 'vitest';
import { defaultDesign } from './design';
import {
  loadSavedDesigns,
  MAX_SAVED_DESIGNS,
  persistSavedDesigns,
  SAVED_DESIGNS_KEY,
  type SavedDesign,
} from './designLibrary';

describe('saved design library', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns an empty list for missing or corrupt storage', () => {
    expect(loadSavedDesigns()).toEqual([]);
    window.localStorage.setItem(SAVED_DESIGNS_KEY, '{ not json');
    expect(loadSavedDesigns()).toEqual([]);
    window.localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify({ nope: true }));
    expect(loadSavedDesigns()).toEqual([]);
  });

  it('persists and restores saved designs with normalized configs', () => {
    const designs: SavedDesign[] = [
      {
        id: 'design-1',
        name: 'Custom Dining table · 240w × 95d × 76h cm · Natural oil Iroko',
        savedAt: '2026-12-23T10:00:00.000Z',
        config: { ...defaultDesign('dining-table'), width: 240, depth: 95, inscription: 'Sunday' },
      },
    ];
    persistSavedDesigns(designs);
    const loaded = loadSavedDesigns();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].name).toContain('Custom Dining table');
    expect(loaded[0].config.width).toBe(240);
    expect(loaded[0].config.inscription).toBe('Sunday');
  });

  it('skips malformed entries, normalizes legacy configs and caps the list', () => {
    const many = Array.from({ length: MAX_SAVED_DESIGNS + 3 }, (_, i) => ({
      id: `design-${i}`,
      name: `Design ${i}`,
      savedAt: '2026-12-23T10:00:00.000Z',
      config: defaultDesign('coffee-table'),
    }));
    window.localStorage.setItem(
      SAVED_DESIGNS_KEY,
      JSON.stringify([
        { id: 4, name: 'bad id' },
        null,
        {
          id: 'legacy-shelf',
          name: '  Legacy   shelving  ',
          config: { piece: 'shelving', width: 260, depth: 270, wood: 'walnut', finish: 'natural', style: 'steel', edge: 'eased', qty: 1 },
        },
        ...many,
      ]),
    );
    const loaded = loadSavedDesigns();
    expect(loaded).toHaveLength(MAX_SAVED_DESIGNS);
    expect(loaded[0].name).toBe('Legacy shelving');
    expect(loaded[0].config.height).toBe(270);
    expect(loaded[0].config.depth).toBe(38);
  });
});
