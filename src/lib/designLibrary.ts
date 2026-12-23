import type { Wood } from '../data/woods';
import { normalizeDesign, type DesignConfig } from './design';

export type SavedDesign = {
  id: string;
  name: string;
  savedAt: string;
  config: DesignConfig;
};

export const SAVED_DESIGNS_KEY = 'iroko.designs.v1';
export const MAX_SAVED_DESIGNS = 12;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export function loadSavedDesigns(woodList?: Wood[]): SavedDesign[] {
  try {
    const raw = window.localStorage.getItem(SAVED_DESIGNS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.id === 'string' && typeof item.name === 'string')
      .map((item) => ({
        id: item.id as string,
        name: (item.name as string).replace(/\s+/g, ' ').trim().slice(0, 120) || 'Saved design',
        savedAt: typeof item.savedAt === 'string' ? item.savedAt : new Date().toISOString(),
        config: normalizeDesign(item.config as Partial<DesignConfig>, woodList),
      }))
      .slice(0, MAX_SAVED_DESIGNS);
  } catch {
    return [];
  }
}

export function persistSavedDesigns(designs: SavedDesign[]) {
  try {
    window.localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(designs.slice(0, MAX_SAVED_DESIGNS)));
  } catch {
    // storage may be unavailable (private mode); the list still works in memory
  }
}
