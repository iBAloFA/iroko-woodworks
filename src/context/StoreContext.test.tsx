import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { StoreProvider, productUnitPrice, useStore } from './StoreContext';
import { products } from '../data/products';
import { defaultDesign } from '../lib/design';

const wrapper = ({ children }: { children: ReactNode }) => <StoreProvider>{children}</StoreProvider>;

const table = products.find((p) => p.slug === 'emi-dining-table')!;

describe('StoreProvider brief', () => {
  it('adds a product, applies the finish multiplier, and merges duplicates', () => {
    const { result } = renderHook(() => useStore(), { wrapper });
    const premium = table.finishes[table.finishes.length - 1];

    act(() => result.current.addProduct(table, premium.name));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.count).toBe(1);
    expect(result.current.subtotal).toBe(productUnitPrice(table, premium.multiplier));
    expect(result.current.items[0].unitPrice).toBe(productUnitPrice(table, premium.multiplier));
    expect(result.current.hasProduct(table.slug)).toBe(true);

    act(() => result.current.addProduct(table, premium.name, 2));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.count).toBe(3);

    // A different finish creates a separate line.
    act(() => result.current.addProduct(table, table.finishes[0].name));
    expect(result.current.items).toHaveLength(2);
    expect(result.current.count).toBe(4);
  });

  it('clamps quantities and supports removal, clearing, and saving', () => {
    const { result } = renderHook(() => useStore(), { wrapper });
    act(() => result.current.addProduct(table, table.finishes[0].name));
    const id = result.current.items[0].id;

    act(() => result.current.setQty(id, 99));
    expect(result.current.items[0].qty).toBe(20);
    act(() => result.current.setQty(id, -3));
    expect(result.current.items[0].qty).toBe(1);

    act(() => result.current.toggleSaved('emi-dining-table'));
    expect(result.current.isSaved('emi-dining-table')).toBe(true);
    act(() => result.current.toggleSaved('emi-dining-table'));
    expect(result.current.isSaved('emi-dining-table')).toBe(false);

    act(() => result.current.removeItem(id));
    expect(result.current.items).toHaveLength(0);

    act(() => result.current.addProduct(table, table.finishes[0].name, 2));
    act(() => result.current.clearBrief());
    expect(result.current.count).toBe(0);
    expect(result.current.subtotal).toBe(0);
  });

  it('adds custom design studio pieces and dedupes identical configs', () => {
    const { result } = renderHook(() => useStore(), { wrapper });
    const config = { ...defaultDesign('dining-table'), width: 240, addons: ['brass-inlay'], qty: 2 };

    act(() => result.current.addCustom(config));
    expect(result.current.items).toHaveLength(1);
    const item = result.current.items[0];
    expect(item.kind).toBe('custom');
    if (item.kind === 'custom') {
      expect(item.qty).toBe(2);
      expect(item.title).toContain('Custom Dining table');
      expect(item.title).toContain('240w');
    }
    expect(result.current.count).toBe(2);

    act(() => result.current.addCustom({ ...config, qty: 1 }));
    expect(result.current.items).toHaveLength(1);
    expect(result.current.count).toBe(3);

    act(() => result.current.addCustom({ ...config, width: 260 }));
    expect(result.current.items).toHaveLength(2);
  });

  it('persists items and saved pieces to localStorage and restores them on mount', () => {
    const first = renderHook(() => useStore(), { wrapper });
    act(() => first.result.current.addProduct(table, table.finishes[0].name, 2));
    act(() => first.result.current.toggleSaved(table.slug));
    first.unmount();

    const stored = JSON.parse(window.localStorage.getItem('iroko.brief.v1') ?? '[]');
    expect(stored).toHaveLength(1);
    expect(stored[0].qty).toBe(2);

    const second = renderHook(() => useStore(), { wrapper });
    expect(second.result.current.items).toHaveLength(1);
    expect(second.result.current.count).toBe(2);
    expect(second.result.current.isSaved(table.slug)).toBe(true);
    second.unmount();
  });

  it('ignores corrupted localStorage payloads', () => {
    window.localStorage.setItem('iroko.brief.v1', '{not json');
    window.localStorage.setItem('iroko.saved.v1', JSON.stringify([1, 'ok', null]));
    const { result } = renderHook(() => useStore(), { wrapper });
    expect(result.current.items).toEqual([]);
    expect(result.current.saved).toEqual(['ok']);
  });
});
