import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { journalCategories, type JournalArticle, type JournalBlock, type JournalCategory } from '../../data/journal';
import { newArticle, uniqueSlug } from '../../lib/content';
import { asset, formatDate } from '../../lib/utils';
import { AdminField, AdminPanel, ImageField, LinesField, SmallButton, inputClass } from './AdminKit';

const categories = journalCategories.filter((c): c is JournalCategory => c !== 'All');

const blockLabels: Record<JournalBlock['type'], string> = {
  p: 'Paragraph',
  h2: 'Heading',
  quote: 'Quote',
  list: 'List',
};

const blockText = (block: JournalBlock) => (block.type === 'list' ? block.items.join('\n') : block.text);

const convertBlock = (block: JournalBlock, type: JournalBlock['type']): JournalBlock => {
  if (type === block.type) return block;
  if (type === 'list') {
    const source = block.type === 'list' ? block.items : block.text.split('\n');
    return { type: 'list', items: source.length ? source : [''] };
  }
  if (type === 'quote') return { type: 'quote', text: blockText(block), cite: '' };
  return { type, text: blockText(block) };
};

export function AdminJournal() {
  const { content, updateContent } = useContent();
  const { journal } = content;
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selected = journal.find((article) => article.slug === selectedSlug) ?? null;

  const addArticle = () => {
    const article = newArticle(journal.map((a) => a.slug));
    updateContent((current) => ({ ...current, journal: [...current.journal, article] }));
    setSelectedSlug(article.slug);
  };

  if (!selected) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[2rem] leading-tight">Journal stories</h2>
            <p className="mt-1 text-[0.88rem] text-ink/60">
              {journal.length} articles · write, edit and feature notes from the bench.
            </p>
          </div>
          <SmallButton tone="primary" onClick={addArticle} testId="add-article">
            <Plus size={15} /> Write a story
          </SmallButton>
        </div>

        <div className="grid gap-3">
          {journal.map((article) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => setSelectedSlug(article.slug)}
              className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-[#fbf8f2] p-3 text-left transition hover:border-clay/40 hover:bg-white"
              data-testid={`article-row-${article.slug}`}
            >
              <img src={asset(article.image)} alt="" className="h-16 w-24 flex-none rounded-xl object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-[1.2rem] leading-tight text-ink">{article.title}</span>
                <span className="mt-1 block truncate text-[0.8rem] text-ink/55">
                  {article.category} · {formatDate(article.date)} · {article.author}
                  {article.featured ? ' · featured' : ''}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const article = selected;

  const update = (patch: Partial<JournalArticle>) => {
    updateContent((current) => ({
      ...current,
      journal: current.journal.map((a) => (a.slug === selectedSlug ? { ...a, ...patch } : a)),
    }));
    if (patch.slug !== undefined) setSelectedSlug(patch.slug);
  };

  const finaliseSlug = () => {
    const clean = uniqueSlug(
      article.slug || article.title,
      journal.filter((a) => a.slug !== article.slug).map((a) => a.slug),
    );
    if (clean !== article.slug) update({ slug: clean });
  };

  const setBlock = (index: number, block: JournalBlock) => {
    update({ body: article.body.map((b, i) => (i === index ? block : b)) });
  };

  const moveBlock = (index: number, delta: number) => {
    const target = index + delta;
    if (target < 0 || target >= article.body.length) return;
    const next = [...article.body];
    [next[index], next[target]] = [next[target], next[index]];
    update({ body: next });
  };

  const removeArticle = () => {
    if (!window.confirm(`Delete “${article.title}”? It will be removed from the journal.`)) return;
    updateContent((current) => ({
      ...current,
      journal: current.journal.filter((a) => a.slug !== article.slug),
    }));
    setSelectedSlug(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSelectedSlug(null)}
          className="inline-flex items-center gap-2 text-[0.84rem] font-semibold text-clay hover:text-clay-dark"
          data-testid="back-to-journal"
        >
          <ArrowLeft size={15} /> All stories
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/journal/${article.slug}`} className="btn btn-outline btn-sm" target="_blank" rel="noreferrer">
            View on site <ExternalLink size={14} />
          </Link>
          <SmallButton tone="danger" onClick={removeArticle}>
            <Trash2 size={14} /> Delete story
          </SmallButton>
        </div>
      </div>

      <AdminPanel title={article.title || 'Untitled story'}>
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Title" required className="sm:col-span-2">
            <input
              className={inputClass}
              value={article.title}
              onChange={(event) => update({ title: event.target.value })}
              data-testid="article-title"
            />
          </AdminField>
          <AdminField label="URL slug">
            <input
              className={inputClass}
              value={article.slug}
              onChange={(event) => update({ slug: event.target.value })}
              onBlur={finaliseSlug}
            />
          </AdminField>
          <AdminField label="Topic">
            <select
              className={inputClass}
              value={article.category}
              onChange={(event) => update({ category: event.target.value as JournalCategory })}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Excerpt" className="sm:col-span-2">
            <textarea className="field resize-y" rows={3} value={article.excerpt} onChange={(event) => update({ excerpt: event.target.value })} />
          </AdminField>
          <AdminField label="Author">
            <input className={inputClass} value={article.author} onChange={(event) => update({ author: event.target.value })} />
          </AdminField>
          <AdminField label="Author role">
            <input className={inputClass} value={article.authorRole} onChange={(event) => update({ authorRole: event.target.value })} />
          </AdminField>
          <AdminField label="Date">
            <input type="date" className={inputClass} value={article.date} onChange={(event) => update({ date: event.target.value })} />
          </AdminField>
          <AdminField label="Reading time">
            <input className={inputClass} value={article.readTime} onChange={(event) => update({ readTime: event.target.value })} />
          </AdminField>
          <label className="flex items-center gap-2 text-[0.86rem] font-medium text-ink/75">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--color-clay)]"
              checked={Boolean(article.featured)}
              onChange={(event) => update({ featured: event.target.checked })}
            />
            Feature at the top of the journal
          </label>
        </div>
      </AdminPanel>

      <AdminPanel title="Cover image">
        <ImageField
          label="Cover image"
          value={article.image}
          onChange={(image) => update({ image })}
          alt={article.imageAlt}
          onAltChange={(imageAlt) => update({ imageAlt })}
          testIdPrefix="article-image"
        />
      </AdminPanel>

      <AdminPanel title="Story body" description="Build the article from paragraphs, headings, pull quotes and lists.">
        <div className="space-y-4">
          {article.body.map((block, index) => (
            <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">
                    Block {index + 1}
                  </span>
                  <select
                    className="field h-9 min-h-0 w-auto py-0 pl-3 text-[0.78rem]"
                    value={block.type}
                    aria-label={`Block ${index + 1} type`}
                    onChange={(event) => setBlock(index, convertBlock(block, event.target.value as JournalBlock['type']))}
                  >
                    {(Object.keys(blockLabels) as JournalBlock['type'][]).map((type) => (
                      <option key={type} value={type}>
                        {blockLabels[type]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => moveBlock(index, -1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 text-ink/60 hover:bg-ink/5 disabled:opacity-30"
                    aria-label={`Move block ${index + 1} up`}
                  >
                    <ArrowUp size={14} />
                  </button>
                  <button
                    type="button"
                    disabled={index === article.body.length - 1}
                    onClick={() => moveBlock(index, 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 text-ink/60 hover:bg-ink/5 disabled:opacity-30"
                    aria-label={`Move block ${index + 1} down`}
                  >
                    <ArrowDown size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => update({ body: article.body.filter((_, i) => i !== index) })}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/12 text-ink/55 hover:text-red-900"
                    aria-label={`Remove block ${index + 1}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {block.type === 'p' && (
                <AdminField label="Paragraph text">
                  <textarea
                    className="field resize-y"
                    rows={4}
                    value={block.text}
                    onChange={(event) => setBlock(index, { type: 'p', text: event.target.value })}
                  />
                </AdminField>
              )}

              {block.type === 'h2' && (
                <AdminField label="Heading text">
                  <input
                    className={inputClass}
                    value={block.text}
                    onChange={(event) => setBlock(index, { type: 'h2', text: event.target.value })}
                  />
                </AdminField>
              )}

              {block.type === 'quote' && (
                <div className="grid gap-3 sm:grid-cols-[1.4fr_0.6fr]">
                  <AdminField label="Quote text">
                    <textarea
                      className="field resize-y"
                      rows={3}
                      value={block.text}
                      onChange={(event) =>
                        setBlock(index, { type: 'quote', text: event.target.value, ...(block.cite ? { cite: block.cite } : {}) })
                      }
                    />
                  </AdminField>
                  <AdminField label="Attribution" hint="Optional.">
                    <input
                      className={inputClass}
                      value={block.cite ?? ''}
                      onChange={(event) => {
                        const cite = event.target.value;
                        setBlock(index, { type: 'quote', text: block.text, ...(cite ? { cite } : {}) });
                      }}
                    />
                  </AdminField>
                </div>
              )}

              {block.type === 'list' && (
                <LinesField
                  label="List items"
                  value={block.items}
                  onChange={(items) => setBlock(index, { type: 'list', items })}
                  rows={4}
                />
              )}
            </div>
          ))}

          <div className="flex flex-wrap gap-2">
            {(['p', 'h2', 'quote', 'list'] as const).map((type) => (
              <SmallButton
                key={type}
                testId={`add-block-${type}`}
                onClick={() => {
                  const block: JournalBlock =
                    type === 'list'
                      ? { type: 'list', items: [''] }
                      : type === 'quote'
                        ? { type: 'quote', text: '', cite: '' }
                        : { type, text: '' };
                  update({ body: [...article.body, block] });
                }}
              >
                <Plus size={14} /> {blockLabels[type]}
              </SmallButton>
            ))}
          </div>
        </div>
      </AdminPanel>

      <div className="flex justify-end pb-4">
        <SmallButton tone="danger" onClick={removeArticle}>
          <Trash2 size={14} /> Delete this story
        </SmallButton>
      </div>
    </div>
  );
}
