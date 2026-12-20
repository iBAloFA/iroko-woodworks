import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { journalCategories, type JournalCategory } from '../data/journal';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset, formatDate } from '../lib/utils';

export function JournalPage() {
  const { content } = useContent();
  const { journal } = content;
  usePageMeta(
    'Journal',
    'Notes from the Iroko Woodworks bench — sourcing timber, slow joinery, care guides and stories from completed projects.',
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const raw = searchParams.get('category') ?? 'All';
  const category = (journalCategories.includes(raw as JournalCategory) ? raw : 'All') as
    | 'All'
    | JournalCategory;

  const articles = useMemo(
    () => (category === 'All' ? journal : journal.filter((a) => a.category === category)),
    [category, journal],
  );

  const showFeatured = category === 'All';
  const featured = showFeatured ? articles.find((a) => a.featured) ?? articles[0] : null;
  const rest = featured ? articles.filter((a) => a.slug !== featured.slug) : articles;

  const setCategory = (next: string) => {
    setSearchParams(next === 'All' ? {} : { category: next }, { replace: true });
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-10 md:pt-14 md:pb-12">
        <div aria-hidden="true" className="ring-wood pointer-events-none absolute -top-28 right-[-8%] h-[380px] w-[380px] rounded-full opacity-60" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
            <Link to="/" className="hover:text-clay">Home</Link>
            <span className="mx-2.5" aria-hidden="true">/</span>
            <span className="text-ink/75">Journal</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-clay">The Journal</p>
              <h1 className="mt-4 text-[clamp(2.6rem,5.8vw,4.8rem)]">
                Notes from <em className="accent-italic">the bench.</em>
              </h1>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                Honest writing on timber, joinery, care and the rooms in between — from the people who cut,
                plane and oil every piece.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter journal by topic">
              {journalCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="chip"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="wrap">
          <p className="sr-only" aria-live="polite">
            Showing {articles.length} {articles.length === 1 ? 'article' : 'articles'}.
          </p>

          {featured && (
            <Reveal className="mb-16">
              <Link to={`/journal/${featured.slug}`} className="group grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                <div className="img-zoom relative aspect-[16/11] overflow-hidden rounded-[2rem] bg-sand lg:aspect-[4/3]">
                  <img
                    src={asset(featured.image)}
                    alt={featured.imageAlt}
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                  />
                  <span className="absolute top-5 left-5 rounded-full bg-cream/95 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase">
                    Featured · {featured.category}
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[0.66rem] tracking-[0.14em] text-ink/50 uppercase">
                    <span className="text-clay">{featured.category}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    <span>{featured.readTime}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    <span>{formatDate(featured.date)}</span>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.02] transition-colors group-hover:text-clay">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-ink/68">{featured.excerpt}</p>
                  <div className="mt-6 flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-[0.95rem] text-brass-light">
                      {featured.author
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')}
                    </span>
                    <div>
                      <p className="text-[0.86rem] font-semibold text-ink">{featured.author}</p>
                      <p className="text-[0.76rem] text-ink/55">{featured.authorRole}</p>
                    </div>
                    <span className="ml-auto inline-flex items-center gap-1.5 text-[0.86rem] font-semibold text-clay">
                      Read story <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          )}

          {rest.length === 0 && !featured ? (
            <div className="rounded-[2rem] border border-dashed border-ink/20 bg-bone/40 px-6 py-16 text-center">
              <h2 className="font-display text-[1.9rem]">Nothing here just yet.</h2>
              <p className="mx-auto mt-2 max-w-md text-[0.94rem] text-ink/60">
                We’re writing this one slowly. Try another topic, or browse everything.
              </p>
              <button type="button" onClick={() => setCategory('All')} className="btn btn-primary btn-sm mt-6">
                View all articles
              </button>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((article, i) => (
                <Reveal key={article.slug} delay={(i % 3) * 80} as="article" className="group flex h-full flex-col">
                  <Link to={`/journal/${article.slug}`} className="img-zoom block aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-bone">
                    <img src={asset(article.image)} alt={article.imageAlt} className="h-full w-full object-cover" loading="lazy" />
                  </Link>
                  <div className="mt-5 flex items-center gap-3 font-mono text-[0.64rem] tracking-[0.14em] uppercase">
                    <span className="text-clay">{article.category}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    <span className="text-ink/45">{article.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-display text-[1.55rem] leading-[1.1]">
                    <Link to={`/journal/${article.slug}`} className="transition-colors group-hover:text-clay">
                      {article.title}
                    </Link>
                  </h2>
                  <p className="mt-3 line-clamp-3 flex-1 text-[0.9rem] leading-relaxed text-ink/62">{article.excerpt}</p>
                  <p className="mt-4 font-mono text-[0.64rem] tracking-[0.12em] text-ink/40 uppercase">
                    {formatDate(article.date)} · {article.author}
                  </p>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
