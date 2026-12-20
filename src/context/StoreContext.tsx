import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '../data/products';
import { useContent } from './ContentContext';
import {
  designSummaryLines,
  designTitle,
  priceDesign,
  serializeDesign,
  type DesignConfig,
} from '../lib/design';
import { roundTo } from '../lib/utils';

export type BriefProductItem = {
  id: string;
  kind: 'product';
  slug: string;
  name: string;
  image: string;
  category: string;
  finish: string;
  finishMultiplier: number;
  unitPrice: number;
  qty: number;
};

export type BriefCustomItem = {
  id: string;
  kind: 'custom';
  title: string;
  lines: { label: string; value: string }[];
  unitPrice: number;
  qty: number;
  config: DesignConfig;
};

export type BriefItem = BriefProductItem | BriefCustomItem;

export type Toast = {
  id: number;
  message: string;
  tone: 'success' | 'info';
};

const BRIEF_KEY = 'iroko.brief.v1';
const SAVED_KEY = 'iroko.saved.v1';

export const productUnitPrice = (product: Pick<Product, 'price'>, finishMultiplier: number) =>
  roundTo(product.price * (1 + finishMultiplier), 1000);

const productItemId = (slug: string, finish: string) => `product:${slug}:${finish}`;

const isBriefItem = (value: unknown): value is BriefItem => {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<BriefItem>;
  if (item.kind === 'product') {
    return (
      typeof item.id === 'string' &&
      typeof item.slug === 'string' &&
      typeof item.name === 'string' &&
      typeof item.unitPrice === 'number' &&
      typeof item.qty === 'number' &&
      typeof item.finish === 'string'
    );
  }
  if (item.kind === 'custom') {
    return (
      typeof item.id === 'string' &&
      typeof item.title === 'string' &&
      typeof item.unitPrice === 'number' &&
      typeof item.qty === 'number' &&
      typeof item.config === 'object' &&
      item.config !== null
    );
  }
  return false;
};

const loadItems = (): BriefItem[] => {
  try {
    const raw = window.localStorage.getItem(BRIEF_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isBriefItem) : [];
  } catch {
    return [];
  }
};

const loadSaved = (): string[] => {
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
};

type StoreValue = {
  items: BriefItem[];
  count: number;
  subtotal: number;
  addProduct: (product: Product, finishName: string, qty?: number) => void;
  addCustom: (config: DesignConfig) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearBrief: () => void;
  hasProduct: (slug: string) => boolean;
  saved: string[];
  toggleSaved: (slug: string) => void;
  isSaved: (slug: string) => boolean;
  briefOpen: boolean;
  setBriefOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toast: Toast | null;
  notify: (message: string, tone?: Toast['tone']) => void;
  dismissToast: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const { content } = useContent();
  const woods = content.woods;
  const [items, setItems] = useState<BriefItem[]>(loadItems);
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [briefOpen, setBriefOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<number | null>(null);
  const toastCounter = useRef(0);

  useEffect(() => {
    try {
      window.localStorage.setItem(BRIEF_KEY, JSON.stringify(items));
    } catch {
      // storage may be unavailable (private mode); the brief still works in memory
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
    } catch {
      // ignore
    }
  }, [saved]);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const notify = useCallback((message: string, tone: Toast['tone'] = 'success') => {
    toastCounter.current += 1;
    setToast({ id: toastCounter.current, message, tone });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const addProduct = useCallback(
    (product: Product, finishName: string, qty = 1) => {
      const finish = product.finishes.find((f) => f.name === finishName) ?? product.finishes[0];
      const id = productItemId(product.slug, finish.name);
      const unitPrice = productUnitPrice(product, finish.multiplier);
      setItems((current) => {
        const existing = current.find((item) => item.id === id);
        if (existing) {
          return current.map((item) =>
            item.id === id ? { ...item, qty: Math.min(20, item.qty + qty) } : item,
          );
        }
        const next: BriefProductItem = {
          id,
          kind: 'product',
          slug: product.slug,
          name: product.name,
          image: product.image,
          category: product.category,
          finish: finish.name,
          finishMultiplier: finish.multiplier,
          unitPrice,
          qty,
        };
        return [...current, next];
      });
    },
    [],
  );

  const addCustom = useCallback((config: DesignConfig) => {
    // Quantity is tracked on the line item, so it is excluded from the identity key.
    const id = `custom:${serializeDesign({ ...config, qty: 1 })}`;
    const price = priceDesign(config, woods);
    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id ? { ...item, qty: Math.min(20, item.qty + config.qty) } : item,
        );
      }
      const next: BriefCustomItem = {
        id,
        kind: 'custom',
        title: designTitle(config, woods),
        lines: designSummaryLines(config, woods),
        unitPrice: price.unit,
        qty: config.qty,
        config,
      };
      return [...current, next];
    });
  }, [woods]);

  const setQty = useCallback((id: string, qty: number) => {
    const nextQty = Math.min(20, Math.max(1, Math.round(qty)));
    setItems((current) => current.map((item) => (item.id === id ? { ...item, qty: nextQty } : item)));
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const clearBrief = useCallback(() => setItems([]), []);

  const hasProduct = useCallback(
    (slug: string) => items.some((item) => item.kind === 'product' && item.slug === slug),
    [items],
  );

  const toggleSaved = useCallback((slug: string) => {
    setSaved((current) =>
      current.includes(slug) ? current.filter((s) => s !== slug) : [...current, slug],
    );
  }, []);

  const isSaved = useCallback((slug: string) => saved.includes(slug), [saved]);

  const { count, subtotal } = useMemo(() => {
    let itemCount = 0;
    let sum = 0;
    for (const item of items) {
      itemCount += item.qty;
      sum += item.unitPrice * item.qty;
    }
    return { count: itemCount, subtotal: sum };
  }, [items]);

  const value = useMemo<StoreValue>(
    () => ({
      items,
      count,
      subtotal,
      addProduct,
      addCustom,
      setQty,
      removeItem,
      clearBrief,
      hasProduct,
      saved,
      toggleSaved,
      isSaved,
      briefOpen,
      setBriefOpen,
      searchOpen,
      setSearchOpen,
      toast,
      notify,
      dismissToast,
    }),
    [
      items,
      count,
      subtotal,
      addProduct,
      addCustom,
      setQty,
      removeItem,
      clearBrief,
      hasProduct,
      saved,
      toggleSaved,
      isSaved,
      briefOpen,
      searchOpen,
      toast,
      notify,
      dismissToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside StoreProvider');
  return context;
}

/** Lock body scroll while any overlay (search, brief, menu, lightbox) is open. */
export function useBodyLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const previous = document.body.style.overflow;
    const previousPad = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = previous;
      document.body.style.paddingRight = previousPad;
    };
  }, [locked]);
}
