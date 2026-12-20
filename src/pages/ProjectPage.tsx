import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Quote, ZoomIn } from 'lucide-react';
import { Lightbox } from '../components/Lightbox';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { ShareRow } from '../components/ShareRow';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../lib/utils';

export function ProjectPage() {
  const { slug = '' } = useParams();
  const { content } = useContent();
  const { products, projects } = content;
  const project = projects.find((p) => p.slug === slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta(project?.title ?? 'Space not found', project?.summary);

  useEffect(() => {
    setLightboxIndex(null);
  }, [slug]);

  if (!project) {
    return (
      <section className="bg-cream py-24">
        <div className="wrap-narrow text-center">
          <p className="eyebrow eyebrow-no-rule justify-center text-clay">Space not found</p>
          <h1 className="mt-5 text-[clamp(2.4rem,5vw,3.8rem)]">That room isn’t in the archive.</h1>
          <p className="mx-auto mt-4 max-w-md text-ink/65">
            The link may be out of date. Explore the spaces we have completed, or tell us about yours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/spaces" className="btn btn-primary">
              All spaces
            </Link>
            <Link to="/commission" className="btn btn-outline">
              Start a brief
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const pieces = project.featuredProducts
    .map((s) => products.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const gallery = project.gallery;

  return (
    <>
      {/* Head */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-8 pb-10 md:pt-10 md:pb-12">
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 font-mono text-[0.66rem] tracking-[0.14em] text-ink/45 uppercase">
            <Link to="/" className="hover:text-clay">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/spaces" className="hover:text-clay">Spaces</Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink/70">{project.title}</span>
          </nav>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <p className="eyebrow text-clay">
                {project.category} · {project.location} · {project.year}
              </p>
              <h1 className="mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.95]">{project.title}</h1>
              <p className="mt-4 max-w-2xl font-display text-[clamp(1.2rem,2.1vw,1.6rem)] leading-snug text-ink/75 italic">
                {project.subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <p className="max-w-md text-[0.94rem] leading-relaxed text-ink/65 lg:text-right">{project.summary}</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/commission" className="btn btn-primary btn-sm">
                  Start a project like this <ArrowRight size={14} />
                </Link>
                <ShareRow title={project.title} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero image + facts */}
      <section className="bg-cream pt-8 pb-14 md:pt-10 md:pb-20">
        <div className="wrap">
          <button
            type="button"
            onClick={() => setLightboxIndex(0)}
            className="img-zoom group relative block aspect-[16/10] w-full overflow-hidden rounded-[2rem] bg-sand text-left md:aspect-[16/8]"
          >
            <span className="sr-only">Open gallery for {project.title}: </span>
            <img
              src={asset(project.image)}
              alt={project.imageAlt}
              className="h-full w-full object-cover"
              fetchPriority="high"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            <span className="absolute right-5 bottom-5 flex items-center gap-2 rounded-full bg-ink/60 px-3.5 py-2 text-[0.76rem] font-semibold text-cream backdrop-blur transition group-hover:bg-ink">
              <ZoomIn size={14} /> View gallery · {gallery.length}
            </span>
            <span className="absolute bottom-5 left-5 hidden max-w-md text-[0.82rem] leading-snug text-cream/85 sm:block">
              {gallery[0]?.caption}
            </span>
          </button>

          <dl className="mt-8 grid gap-x-8 gap-y-6 border-y border-ink/10 py-7 sm:grid-cols-2 lg:grid-cols-4">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-[0.64rem] tracking-[0.18em] text-clay uppercase">{fact.label}</dt>
                <dd className="mt-2 text-[0.94rem] leading-relaxed font-medium text-ink/85">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream pb-16 md:pb-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-16">
          <aside className="lg:sticky lg:top-[128px] lg:self-start">
            <dl className="grid grid-cols-2 gap-6 rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-7">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-display text-[clamp(2rem,3vw,2.6rem)] leading-none text-ink">{metric.value}</dd>
                  <dd className="mt-2 font-mono text-[0.62rem] tracking-[0.14em] text-ink/50 uppercase">{metric.label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 rounded-[1.75rem] border border-ink/10 bg-bone/50 p-6 sm:p-7">
              <p className="font-mono text-[0.64rem] tracking-[0.16em] text-clay uppercase">Pieces in this space</p>
              <ul className="mt-3 divide-y divide-ink/10">
                {pieces.map((piece) => (
                  <li key={piece.slug}>
                    <Link to={`/collection/${piece.slug}`} className="group flex items-center justify-between gap-3 py-3 text-[0.9rem] font-semibold text-ink transition hover:text-clay">
                      {piece.name}
                      <ArrowUpRight size={14} className="flex-none text-ink/35 transition group-hover:text-clay" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/commission" className="btn btn-primary btn-sm mt-5 w-full">
                Commission something similar <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          <div>
            {project.story.map((section) => (
              <Reveal key={section.label} className="border-t border-ink/10 pt-7 pb-9 first:border-t-0 first:pt-0">
                <p className="font-mono text-[0.64rem] tracking-[0.18em] text-clay uppercase">{section.label}</p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.06]">{section.title}</h2>
                <div className="mt-5 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="max-w-2xl text-[1rem] leading-[1.8] text-ink/72">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}

            {project.quote && (
              <Reveal className="on-dark relative overflow-hidden rounded-[1.75rem] bg-ink p-7 text-cream sm:p-10">
                <div aria-hidden="true" className="ring-wood pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full opacity-70" />
                <Quote size={28} className="relative text-brass" strokeWidth={1.4} />
                <blockquote className="relative mt-4">
                  <p className="font-display text-[clamp(1.5rem,2.8vw,2.2rem)] leading-[1.25] font-light text-cream">
                    “{project.quote.text}”
                  </p>
                  <footer className="mt-5 text-[0.86rem] text-cream/60">— {project.quote.author}</footer>
                </blockquote>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Gallery */}
      {gallery.length > 1 && (
        <section className="bg-bone py-16 md:py-20">
          <div className="wrap">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-clay">From the same project</p>
                <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">Details, in the wild.</h2>
              </div>
              <button type="button" onClick={() => setLightboxIndex(0)} className="link-line text-clay">
                Open full gallery <ZoomIn size={14} />
              </button>
            </Reveal>

            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.slice(1, 4).map((image, i) => (
                <Reveal key={image.src + i} delay={i * 80}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i + 1)}
                    className="group block w-full text-left"
                  >
                    <span className="sr-only">Open image: </span>
                    <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-sand">
                      <img src={asset(image.src)} alt={image.alt} className="h-full w-full object-cover" loading="lazy" />
                      <span className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-cream/95 text-ink opacity-0 transition group-hover:opacity-100">
                        <ZoomIn size={15} />
                      </span>
                    </div>
                    <p className="mt-3 text-[0.84rem] leading-relaxed text-ink/60">{image.caption}</p>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pieces */}
      {pieces.length > 0 && (
        <section className="bg-cream py-16 md:py-24">
          <div className="wrap">
            <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-clay">Made for this space</p>
                <h2 className="mt-4 text-[clamp(2rem,4vw,3.2rem)]">The pieces behind the room.</h2>
              </div>
              <Link to="/collection" className="link-line text-clay">
                Explore the collection <ArrowRight size={15} />
              </Link>
            </Reveal>
            <div className="mt-9 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {pieces.map((piece, i) => (
                <Reveal key={piece.slug} delay={i * 80}>
                  <ProductCard product={piece} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next project */}
      <section className="on-dark bg-ink py-14 text-cream md:py-16">
        <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[0.64rem] tracking-[0.18em] text-brass-light uppercase">Next space</p>
            <p className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">{next.title}</p>
            <p className="mt-2 text-[0.9rem] text-cream/60">
              {next.location} · {next.category} · {next.year}
            </p>
          </div>
          <div className="flex flex-none flex-wrap gap-3">
            <Link to={`/spaces/${next.slug}`} className="btn btn-light">
              View {next.title} <ArrowRight size={16} />
            </Link>
            <Link to="/spaces" className="btn btn-brass-outline">
              All spaces
            </Link>
          </div>
        </div>
      </section>

      <Lightbox
        images={gallery}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndexChange={setLightboxIndex}
      />
    </>
  );
}
