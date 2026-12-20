import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, Search, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useBodyLock, useStore } from '../context/StoreContext';
import type { JournalArticle } from '../data/journal';
import type { Product } from '../data/products';
import type { Project } from '../data/projects';
import type { Wood } from '../data/woods';
import { asset, cn, formatDate } from '../lib/utils';

type SearchEntry = {
  id: string;
  group: 'Pieces' | 'Projects' | 'Journal' | 'Pages' | 'Timbers';
  title: string;
  subtitle: string;
  to: string;
  image?: string;
  haystack: string;
  titleLower: string;
};

const buildIndex = (
  siteName: string,
  products: Product[],
  projects: Project[],
  journal: JournalArticle[],
  woods: Wood[],
): SearchEntry[] => {
  const pageEntries: SearchEntry[] = (
    [
      { id: 'page-collection', group: 'Pages', title: 'The Collection', subtitle: `All ${products.length} made-to-order pieces`, to: '/collection' },
      { id: 'page-design', group: 'Pages', title: 'Design Studio', subtitle: 'Configure a custom piece with live pricing', to: '/design' },
      { id: 'page-spaces', group: 'Pages', title: 'Spaces', subtitle: 'Completed homes, hotels and studies', to: '/spaces' },
      { id: 'page-atelier', group: 'Pages', title: 'The Atelier', subtitle: 'Our story, workshop and materials', to: '/atelier' },
      { id: 'page-journal', group: 'Pages', title: 'Journal', subtitle: 'Notes on craft, timber and care', to: '/journal' },
      { id: 'page-commission', group: 'Pages', title: 'Start a brief', subtitle: 'Commission a piece or a full room', to: '/commission' },
      { id: 'page-contact', group: 'Pages', title: 'Contact & consultations', subtitle: 'Book an atelier visit, video call or phone call', to: '/contact' },
      { id: 'page-search', group: 'Pages', title: siteName, subtitle: 'Home', to: '/' },
    ] as const
  ).map((entry) => ({
    ...entry,
    titleLower: entry.title.toLowerCase(),
    haystack: `${entry.title} ${entry.subtitle}`.toLowerCase(),
  }));

  return [
    ...products.map((product) => ({
      id: `product-${product.slug}`,
      group: 'Pieces' as const,
      title: product.name,
      subtitle: `${product.category} · from ${product.price.toLocaleString('en-NG')} NGN`,
      to: `/collection/${product.slug}`,
      image: product.image,
      titleLower: product.name.toLowerCase(),
      haystack: `${product.name} ${product.category} ${product.tagline} ${product.blurb} ${product.description} ${product.materials.join(' ')} ${product.space} ${product.badge ?? ''}`.toLowerCase(),
    })),
    ...projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects' as const,
      title: project.title,
      subtitle: `${project.location} · ${project.category} · ${project.year}`,
      to: `/spaces/${project.slug}`,
      image: project.image,
      titleLower: project.title.toLowerCase(),
      haystack: `${project.title} ${project.subtitle} ${project.location} ${project.category} ${project.scope} ${project.summary}`.toLowerCase(),
    })),
    ...journal.map((article) => ({
      id: `journal-${article.slug}`,
      group: 'Journal' as const,
      title: article.title,
      subtitle: `${article.category} · ${article.readTime} · ${formatDate(article.date)}`,
      to: `/journal/${article.slug}`,
      image: article.image,
      titleLower: article.title.toLowerCase(),
      haystack: `${article.title} ${article.excerpt} ${article.category} ${article.body
        .map((b) => (b.type === 'list' ? b.items.join(' ') : b.text))
        .join(' ')}`.toLowerCase(),
    })),
    ...woods.map((wood) => ({
      id: `wood-${wood.id}`,
      group: 'Timbers' as const,
      title: wood.name,
      subtitle: `${wood.origin} · ${wood.janka} Janka`,
      to: '/atelier#wood-library',
      titleLower: wood.name.toLowerCase(),
      haystack: `${wood.name} ${wood.botanical} ${wood.origin} ${wood.character} ${wood.bestFor} timber wood`.toLowerCase(),
    })),
    ...pageEntries,
  ];
};

const groupOrder: SearchEntry['group'][] = ['Pieces', 'Projects', 'Journal', 'Timbers', 'Pages'];

const popular = ['Dining table', 'Walnut', 'Bedroom', 'Design Studio', 'Care guide'];

const searchIndex = (index: SearchEntry[], query: string): SearchEntry[] => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored: { entry: SearchEntry; score: number }[] = [];
  for (const entry of index) {
    let score = 0;
    let allMatch = true;
    for (const token of tokens) {
      if (entry.titleLower.includes(token)) score += 6;
      else if (entry.haystack.includes(token)) score += 2;
      else {
        allMatch = false;
        break;
      }
    }
    if (allMatch && score > 0) scored.push({ entry, score });
  }
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      groupOrder.indexOf(a.entry.group) - groupOrder.indexOf(b.entry.group) ||
      a.entry.title.localeCompare(b.entry.title),
  );
  return scored.slice(0, 14).map((s) => s.entry);
};

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const { content } = useContent();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useBodyLock(searchOpen);

  const index = useMemo(
    () => buildIndex(content.site.name, content.products, content.projects, content.journal, content.woods),
    [content.site.name, content.products, content.projects, content.journal, content.woods],
  );
  const results = useMemo(() => searchIndex(index, query), [index, query]);
  const grouped = useMemo(
    () =>
      groupOrder
        .map((group) => ({ group, entries: results.filter((r) => r.group === group) }))
        .filter((g) => g.entries.length > 0),
    [results],
  );

  useEffect(() => {
    if (!searchOpen) return;
    setQuery('');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!searchOpen) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    node?.scrollIntoView({ block: 'nearest' });
  }, [active, searchOpen]);

  if (!searchOpen) return null;

  const go = (to: string) => {
    setSearchOpen(false);
    navigate(to);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length) setActive((i) => (i + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) setActive((i) => (i - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = results[active];
      if (target) go(target.to);
    }
  };

  let flatIndex = -1;

  return (
    <div
      className="animate-fade fixed inset-0 z-[75] flex items-start justify-center overflow-y-auto bg-ink/72 px-4 pt-[8vh] pb-10 backdrop-blur-md sm:pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label={`Search ${content.site.name}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="animate-rise w-full max-w-2xl overflow-hidden rounded-3xl border border-cream/10 bg-cream text-ink shadow-[0_40px_120px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-3 border-b border-ink/10 px-5 py-4 sm:px-6">
          <Search size={20} className="flex-none text-clay" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search pieces, projects, timbers, journal…"
            aria-label="Search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-autocomplete="list"
            aria-activedescendant={results[active] ? `search-option-${results[active].id}` : undefined}
            className="h-10 min-w-0 flex-1 bg-transparent text-[1.02rem] font-medium text-ink placeholder:text-ink/40 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="flex h-9 w-9 flex-none items-center justify-center rounded-full text-ink/55 transition hover:bg-ink/8 hover:text-ink"
          >
            <X size={18} />
          </button>
        </div>

        <div ref={listRef} id="search-results" role="listbox" aria-label="Search results" className="max-h-[58vh] overflow-y-auto p-3 sm:p-4">
          {query.trim() === '' && (
            <div className="px-3 py-4">
              <p className="font-mono text-[0.66rem] tracking-[0.18em] text-ink/45 uppercase">
                Popular searches
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {popular.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setQuery(term);
                      inputRef.current?.focus();
                    }}
                    className="chip"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <p className="mt-6 text-sm leading-relaxed text-ink/55">
                Looking for something made to measure? Try{' '}
                <button
                  type="button"
                  onClick={() => go('/design')}
                  className="font-semibold text-clay underline decoration-clay/40 underline-offset-4 hover:decoration-clay"
                >
                  the Design Studio
                </button>{' '}
                or browse the full collection.
              </p>
            </div>
          )}

          {query.trim() !== '' && results.length === 0 && (
            <div className="px-3 py-8 text-center">
              <p className="font-display text-2xl">No matches for “{query.trim()}”.</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-ink/60">
                Try a simpler term like “table”, “walnut” or “bedroom” — or write to us and a designer
                will point you in the right direction.
              </p>
              <button type="button" onClick={() => go('/contact')} className="btn btn-primary btn-sm mt-5">
                Ask a designer
              </button>
            </div>
          )}

          {grouped.map(({ group, entries }) => (
            <div key={group} className="mb-2 last:mb-0">
              <p className="px-3 pt-3 pb-1.5 font-mono text-[0.64rem] tracking-[0.2em] text-ink/45 uppercase">
                {group}
              </p>
              {entries.map((entry) => {
                flatIndex += 1;
                const idx = flatIndex;
                const isActive = idx === active;
                return (
                  <button
                    key={entry.id}
                    id={`search-option-${entry.id}`}
                    data-index={idx}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onMouseEnter={() => setActive(idx)}
                    onClick={() => go(entry.to)}
                    className={cn(
                      'flex w-full items-center gap-3.5 rounded-2xl px-3 py-2.5 text-left transition-colors',
                      isActive ? 'bg-ink text-cream' : 'hover:bg-ink/5',
                    )}
                  >
                    {entry.image ? (
                      <img
                        src={asset(entry.image)}
                        alt=""
                        loading="lazy"
                        className="h-12 w-12 flex-none rounded-xl object-cover"
                      />
                    ) : (
                      <span
                        className={cn(
                          'flex h-12 w-12 flex-none items-center justify-center rounded-xl font-display text-lg',
                          isActive ? 'bg-cream/10 text-brass-light' : 'bg-ink/6 text-clay',
                        )}
                      >
                        {entry.group === 'Pages' ? '§' : entry.group === 'Timbers' ? '◍' : '·'}
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[0.92rem] font-semibold">{entry.title}</span>
                      <span
                        className={cn(
                          'mt-0.5 block truncate text-[0.78rem]',
                          isActive ? 'text-cream/60' : 'text-ink/55',
                        )}
                      >
                        {entry.subtitle}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      className={cn('flex-none', isActive ? 'text-brass-light' : 'text-ink/30')}
                    />
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="hidden items-center justify-between gap-4 border-t border-ink/10 bg-bone/40 px-5 py-2.5 font-mono text-[0.64rem] tracking-[0.08em] text-ink/50 sm:flex">
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-ink/15 bg-cream px-1.5 py-0.5">↑</kbd>
            <kbd className="rounded border border-ink/15 bg-cream px-1.5 py-0.5">↓</kbd>
            to navigate
          </span>
          <span className="flex items-center gap-1.5">
            <CornerDownLeft size={12} /> to open
          </span>
          <span className="flex items-center gap-1.5">
            <kbd className="rounded border border-ink/15 bg-cream px-1.5 py-0.5">esc</kbd> to close
          </span>
        </div>
      </div>
    </div>
  );
}
