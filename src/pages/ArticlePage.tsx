import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ShareRow } from '../components/ShareRow';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset, formatDate } from '../lib/utils';

export function ArticlePage() {
  const { slug = '' } = useParams();
  const { content } = useContent();
  const { journal } = content;
  const article = journal.find((a) => a.slug === slug);
  usePageMeta(article?.title ?? 'Story not found', article?.excerpt);

  if (!article) {
    return (
      <section className="bg-cream py-24">
        <div className="wrap-narrow text-center">
          <p className="eyebrow eyebrow-no-rule justify-center text-clay">Story not found</p>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.8rem)]">That story isn’t on the shelf.</h1>
          <p className="mx-auto mt-4 max-w-md text-ink/65">
            The link may be out of date. Browse the journal for our latest notes from the bench.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/journal" className="btn btn-primary">
              Back to the journal
            </Link>
            <Link to="/collection" className="btn btn-outline">
              Explore the collection
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = journal.filter((a) => a.slug !== article.slug).slice(0, 3);
  const initials = article.author
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('');

  return (
    <>
      <article>
        <header className="bg-bone/70 pt-8 pb-10 md:pt-10 md:pb-12">
          <div className="wrap-narrow">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[0.66rem] tracking-[0.14em] text-ink/45 uppercase">
              <Link to="/" className="hover:text-clay">Home</Link>
              <ChevronRight size={12} />
              <Link to="/journal" className="hover:text-clay">Journal</Link>
              <ChevronRight size={12} />
              <span className="text-ink/70">{article.category}</span>
            </nav>

            <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-[0.66rem] tracking-[0.14em] uppercase">
              <Link to={`/journal?category=${article.category}`} className="rounded-full bg-clay/10 px-3 py-1 text-clay-dark transition hover:bg-clay hover:text-cream">
                {article.category}
              </Link>
              <span className="text-ink/50">{article.readTime}</span>
              <span className="h-1 w-1 rounded-full bg-ink/25" aria-hidden="true" />
              <time dateTime={article.date} className="text-ink/50">{formatDate(article.date)}</time>
            </div>

            <h1 className="mt-5 text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[0.98]">{article.title}</h1>
            <p className="mt-5 max-w-2xl font-display text-[clamp(1.15rem,2vw,1.45rem)] leading-snug text-ink/70 italic">
              {article.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-[1rem] text-brass-light">
                  {initials}
                </span>
                <div>
                  <p className="text-[0.9rem] font-semibold text-ink">{article.author}</p>
                  <p className="text-[0.78rem] text-ink/55">{article.authorRole}</p>
                </div>
              </div>
              <ShareRow title={article.title} />
            </div>
          </div>
        </header>

        <div className="bg-cream pt-8 md:pt-10">
          <div className="wrap">
            <figure className="overflow-hidden rounded-[2rem] bg-sand">
              <img
                src={asset(article.image)}
                alt={article.imageAlt}
                className="aspect-[16/9] w-full object-cover"
                fetchPriority="high"
              />
            </figure>
          </div>
        </div>

        <div className="bg-cream py-12 md:py-16">
          <div className="wrap-narrow">
            <div className="space-y-6">
              {article.body.map((block, i) => {
                if (block.type === 'h2') {
                  return (
                    <h2 key={i} className="pt-5 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.1]">
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'quote') {
                  return (
                    <blockquote key={i} className="my-8 border-l-2 border-clay pl-6 sm:pl-8">
                      <p className="font-display text-[clamp(1.5rem,2.8vw,2.1rem)] leading-[1.25] font-light tracking-[-0.01em] text-ink">
                        “{block.text}”
                      </p>
                      {block.cite && <footer className="mt-3 text-[0.82rem] text-ink/50">— {block.cite}</footer>}
                    </blockquote>
                  );
                }
                if (block.type === 'list') {
                  return (
                    <ul key={i} className="my-2 space-y-3 rounded-2xl border border-ink/10 bg-[#fbf8f2] p-6">
                      {block.items.map((item) => (
                        <li key={item} className="flex gap-3 text-[0.96rem] leading-relaxed text-ink/75">
                          <Check size={16} className="mt-1 flex-none text-clay" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'text-[1.14rem] leading-[1.8] font-medium text-ink/85 first-letter:float-left first-letter:mt-1 first-letter:mr-3 first-letter:font-display first-letter:text-[3.6rem] first-letter:leading-[0.8] first-letter:font-normal first-letter:text-clay'
                        : 'text-[1.04rem] leading-[1.85] text-ink/75'
                    }
                  >
                    {block.text}
                  </p>
                );
              })}
            </div>

            <div className="mt-12 flex flex-col gap-5 rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full bg-ink font-display text-[1.1rem] text-brass-light">
                  {initials}
                </span>
                <div>
                  <p className="font-mono text-[0.62rem] tracking-[0.16em] text-clay uppercase">Written by</p>
                  <p className="mt-1 font-display text-[1.3rem] leading-tight">{article.author}</p>
                  <p className="text-[0.8rem] text-ink/55">{article.authorRole} · Iroko Woodworks</p>
                </div>
              </div>
              <Link to="/atelier" className="link-line text-clay">
                Meet the atelier <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related */}
      <section className="bg-bone py-16 md:py-20">
        <div className="wrap">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-clay">Keep reading</p>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">More notes from the bench.</h2>
            </div>
            <Link to="/journal" className="link-line text-clay">
              All journal stories <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="mt-9 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 80}>
                <article className="group flex h-full flex-col">
                  <Link to={`/journal/${item.slug}`} className="img-zoom block aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand">
                    <img src={asset(item.image)} alt={item.imageAlt} className="h-full w-full object-cover" loading="lazy" />
                  </Link>
                  <div className="mt-4 flex items-center gap-3 font-mono text-[0.64rem] tracking-[0.14em] uppercase">
                    <span className="text-clay">{item.category}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    <span className="text-ink/45">{item.readTime}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[1.45rem] leading-[1.1]">
                    <Link to={`/journal/${item.slug}`} className="transition-colors group-hover:text-clay">
                      {item.title}
                    </Link>
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-clay">
                    Read story <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
