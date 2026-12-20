import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { projectCategories, type ProjectCategory } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../lib/utils';

export function SpacesPage() {
  const { content } = useContent();
  const { projects } = content;
  usePageMeta(
    'Spaces',
    'Residential, hospitality and workplace projects by Iroko Woodworks — dining rooms, media walls, hotel lobbies, bedrooms and studies across Nigeria.',
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const raw = searchParams.get('category') ?? 'All';
  const category = (projectCategories.includes(raw as ProjectCategory) ? raw : 'All') as
    | 'All'
    | ProjectCategory;

  const filtered = useMemo(
    () => (category === 'All' ? projects : projects.filter((p) => p.category === category)),
    [category, projects],
  );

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
            <span className="text-ink/75">Spaces</span>
          </nav>
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-clay">Spaces</p>
              <h1 className="mt-4 text-[clamp(2.6rem,5.8vw,4.8rem)]">
                Rooms we’ve <em className="accent-italic">quietly changed.</em>
              </h1>
              <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                Completed commissions across Lagos, Abuja and beyond — each one a collaboration between a
                client’s brief, an architect’s shell and our bench.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter spaces by type">
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className="chip"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                  <span className="font-mono text-[0.64rem] opacity-55">
                    {cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-14 md:py-20">
        <div className="wrap">
          <p className="sr-only" aria-live="polite">
            Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}.
          </p>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
            {filtered.map((project, i) => {
              const wide = i === 0 && filtered.length > 1;
              return (
                <Reveal
                  key={project.slug}
                  delay={(i % 2) * 90}
                  className={wide ? 'md:col-span-2' : ''}
                  as="article"
                >
                  <Link to={`/spaces/${project.slug}`} className="group block">
                    <div
                      className={`img-zoom relative overflow-hidden rounded-[1.9rem] bg-sand ${
                        wide ? 'aspect-[16/10] md:aspect-[16/8]' : 'aspect-[16/11]'
                      }`}
                    >
                      <img
                        src={asset(project.image)}
                        alt={project.imageAlt}
                        className="h-full w-full object-cover"
                        loading={i < 2 ? 'eager' : 'lazy'}
                      />
                      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                      <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase">
                        {project.category} · {project.year}
                      </span>
                      <div className={`absolute inset-x-5 bottom-5 text-cream sm:inset-x-7 sm:bottom-7 ${wide ? 'max-w-2xl' : ''}`}>
                        <p className="font-mono text-[0.64rem] tracking-[0.16em] text-brass-light uppercase">
                          {project.location} · {project.duration}
                        </p>
                        <h2 className={`mt-2 font-display leading-[1.02] text-cream ${wide ? 'text-[clamp(2rem,4vw,3.3rem)]' : 'text-[clamp(1.7rem,2.8vw,2.3rem)]'}`}>
                          {project.title}
                        </h2>
                        <p className={`mt-2 text-cream/80 ${wide ? 'max-w-xl text-[0.98rem]' : 'text-[0.9rem]'}`}>
                          {wide ? project.summary : project.subtitle}
                        </p>
                      </div>
                      <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <dl className="flex flex-wrap gap-x-8 gap-y-2">
                        {project.metrics.slice(0, 3).map((metric) => (
                          <div key={metric.label}>
                            <dt className="sr-only">{metric.label}</dt>
                            <dd className="font-display text-[1.35rem] leading-none">{metric.value}</dd>
                            <dd className="mt-1 font-mono text-[0.6rem] tracking-[0.12em] text-ink/45 uppercase">
                              {metric.label}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <span className="inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-clay">
                        View project <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-16 flex flex-col items-start gap-5 rounded-[2rem] bg-ink px-6 py-10 text-cream sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div>
              <p className="font-mono text-[0.64rem] tracking-[0.18em] text-brass-light uppercase">Your space next</p>
              <p className="mt-2 max-w-xl font-display text-[1.8rem] leading-tight">
                Every project here started as a short conversation and a few measurements.
              </p>
            </div>
            <div className="flex flex-none flex-wrap gap-3">
              <Link to="/commission" className="btn btn-light">
                Start a brief <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-brass-outline">
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
