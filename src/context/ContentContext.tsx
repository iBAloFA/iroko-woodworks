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
import {
  defaultContent,
  normalizeContent,
  validateImport,
  type Content,
  type HomeContent,
  type SiteSettings,
} from '../lib/content';
import { clearDraft, readDraft, writeDraft } from '../lib/contentStorage';
import { asset } from '../lib/utils';

export type ContentSource = 'defaults' | 'published' | 'draft';
export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';
export type StorageKind = 'indexeddb' | 'localstorage' | 'none';

type ContentContextValue = {
  content: Content;
  published: Content;
  source: ContentSource;
  hydrated: boolean;
  hasDraft: boolean;
  saveStatus: SaveStatus;
  storageKind: StorageKind;
  updateContent: (updater: (current: Content) => Content) => void;
  updateSite: (patch: Partial<SiteSettings>) => void;
  updateHome: (patch: Partial<HomeContent>) => void;
  replaceContent: (next: Content) => void;
  importContent: (raw: unknown) => { ok: boolean; error?: string };
  resetDraft: () => Promise<void>;
  resetToDefaults: () => void;
};

const fallbackContent = defaultContent();

const ContentContext = createContext<ContentContextValue>({
  content: fallbackContent,
  published: fallbackContent,
  source: 'defaults',
  hydrated: true,
  hasDraft: false,
  saveStatus: 'idle',
  storageKind: 'none',
  updateContent: () => undefined,
  updateSite: () => undefined,
  updateHome: () => undefined,
  replaceContent: () => undefined,
  importContent: () => ({ ok: false, error: 'Admin content editing is unavailable.' }),
  resetDraft: async () => undefined,
  resetToDefaults: () => undefined,
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(() => defaultContent());
  const contentRef = useRef<Content>(content);
  const [published, setPublished] = useState<Content>(contentRef.current);
  const publishedRef = useRef<Content>(contentRef.current);
  const [publishedCustom, setPublishedCustom] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [storageKind, setStorageKind] = useState<StorageKind>('none');

  const writeSeq = useRef(0);
  const writeTimer = useRef<number | null>(null);
  const pendingRef = useRef<Content | null>(null);
  const writeQueue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    let cancelled = false;
    (async () => {
      let remote: Content | null = null;
      try {
        const response = await fetch(asset('content.json'), { cache: 'no-store' });
        if (response.ok) {
          const raw = await response.text();
          if (raw.trim().startsWith('{')) {
            const result = validateImport(JSON.parse(raw));
            if (result.ok && result.content) remote = result.content;
          }
        }
      } catch {
        // No published content snapshot yet — defaults remain in place.
      }

      const draftRaw = await readDraft();
      if (cancelled) return;

      if (remote) {
        publishedRef.current = remote;
        setPublished(remote);
        setPublishedCustom(true);
      }

      const draftResult = draftRaw !== null ? validateImport(draftRaw) : null;
      const draftContent = draftResult?.ok && draftResult.content ? draftResult.content : null;
      const next = draftContent ?? remote;
      if (next) {
        contentRef.current = next;
        setContent(next);
      }
      if (draftContent) setHasDraft(true);
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const flushPending = useCallback(() => {
    if (writeTimer.current) {
      window.clearTimeout(writeTimer.current);
      writeTimer.current = null;
    }
    const next = pendingRef.current;
    if (!next) return;
    pendingRef.current = null;
    const seq = ++writeSeq.current;
    writeQueue.current = writeQueue.current
      .then(async () => {
        const result = await writeDraft(next);
        if (seq !== writeSeq.current || pendingRef.current) return;
        if (result === 'failed') {
          setSaveStatus('error');
        } else {
          setHasDraft(true);
          setSaveStatus('saved');
          setStorageKind(result === 'idb' ? 'indexeddb' : 'localstorage');
        }
      })
      .catch(() => {
        if (seq === writeSeq.current) setSaveStatus('error');
      });
  }, []);

  const persist = useCallback(
    (next: Content) => {
      contentRef.current = next;
      setContent(next);
      setSaveStatus('saving');
      pendingRef.current = next;
      if (writeTimer.current) window.clearTimeout(writeTimer.current);
      writeTimer.current = window.setTimeout(flushPending, 300);
    },
    [flushPending],
  );

  const updateContent = useCallback(
    (updater: (current: Content) => Content) => {
      persist(updater(contentRef.current));
    },
    [persist],
  );

  const updateSite = useCallback(
    (patch: Partial<SiteSettings>) => {
      persist({ ...contentRef.current, site: { ...contentRef.current.site, ...patch } });
    },
    [persist],
  );

  const updateHome = useCallback(
    (patch: Partial<HomeContent>) => {
      persist({ ...contentRef.current, home: { ...contentRef.current.home, ...patch } });
    },
    [persist],
  );

  const replaceContent = useCallback(
    (next: Content) => {
      persist(normalizeContent(next));
    },
    [persist],
  );

  const importContent = useCallback(
    (raw: unknown) => {
      const result = validateImport(raw);
      if (!result.ok || !result.content) return { ok: false, error: result.error };
      persist(result.content);
      return { ok: true };
    },
    [persist],
  );

  const resetDraft = useCallback(async () => {
    if (writeTimer.current) {
      window.clearTimeout(writeTimer.current);
      writeTimer.current = null;
    }
    pendingRef.current = null;
    writeSeq.current += 1;
    await writeQueue.current.catch(() => undefined);
    await clearDraft();
    const base = publishedRef.current;
    contentRef.current = base;
    setContent(base);
    setHasDraft(false);
    setSaveStatus('idle');
    setStorageKind('none');
  }, []);

  const resetToDefaults = useCallback(() => {
    persist(defaultContent());
  }, [persist]);

  const value = useMemo<ContentContextValue>(
    () => ({
      content,
      published,
      source: hasDraft ? 'draft' : publishedCustom ? 'published' : 'defaults',
      hydrated,
      hasDraft,
      saveStatus,
      storageKind,
      updateContent,
      updateSite,
      updateHome,
      replaceContent,
      importContent,
      resetDraft,
      resetToDefaults,
    }),
    [
      content,
      published,
      hasDraft,
      publishedCustom,
      hydrated,
      saveStatus,
      storageKind,
      updateContent,
      updateSite,
      updateHome,
      replaceContent,
      importContent,
      resetDraft,
      resetToDefaults,
    ],
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export const useContent = () => useContext(ContentContext);
