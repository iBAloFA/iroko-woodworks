import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Ruler } from 'lucide-react';
import { DesignPreview } from '../components/DesignPreview';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { Testimonials } from '../components/Testimonials';
import { WoodLibrary } from '../components/WoodLibrary';
import { journal } from '../data/journal';
import { processSteps, values } from '../data/extras';
import { products } from '../data/products';
import { projects } from '../data/projects';
import { nextBookingLabel, site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { designTitle, priceDesign, type DesignConfig } from '../lib/design';
import { asset, formatDate, formatNaira } from '../lib/utils';

const heroProductSlugs = ['emi-dining-table', 'oba-lounge-chair', 'bask-console', 'ala-bed', 'ita-coffee-tables', 'oja-shelving'];

const demoConfig: DesignConfig = {
  piece: 'dining-table',
  width: 260,
  depth: 100,
  wood: 'walnut',
  finish: 'natural',
  style: 'trestle',
  edge: 'live',
  addons: ['brass-inlay'],
  qty: 1,
};

const marqueeWords = [
  'Solid Iroko',
  'Hand-cut joinery',
  'Made in Lagos',
  'Made to measure',
  '36-month guarantee',
  'Timber with a passport',
  'Seven species in stock',
  'Pieces made to be kept',
];

export function HomePage() {
  usePageMeta('', site.description);
  const featured = heroProductSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const latestJournal = journal.slice(0, 3);
  const demoPrice = priceDesign(demoConfig);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream">
        <img
          src={asset('images/hero.webp')}
          alt="A sunlit Lagos living room with a low solid-iroko sofa in ivory bouclé, a round carved timber coffee table and arched windows looking out over the city."
          className="absolute inset-0 h-full w-full object-cover object-[70%_center] md:object-center"
          fetchPriority="high"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/50 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/5 to-ink/55" />

        <div className="wrap relative flex flex-1 flex-col justify-end pt-44 pb-12 md:pt-52 md:pb-16 lg:justify-center lg:pt-40 lg:pb-24">
          <div className="max-w-3xl">
            <p className="eyebrow animate-rise text-brass-light">
              Bespoke furniture &amp; joinery · Lagos, since 2014
            </p>
            <h1
              className="animate-rise mt-6 text-[clamp(3.3rem,9.6vw,8.2rem)] leading-[0.88] tracking-[-0.035em] text-cream"
              style={{ animationDelay: '80ms', fontVariationSettings: "'opsz' 144, 'SOFT' 30" }}
            >
              Furniture
              <br />
              with <em className="accent-italic text-brass-light">roots.</em>
            </h1>
            <p
              className="animate-rise mt-7 max-w-xl text-[1.02rem] leading-relaxed text-cream/80 md:text-[1.12rem]"
              style={{ animationDelay: '180ms' }}
            >
              Solid-timber furniture and architectural joinery, designed and hand-built to order in our
              Ogudu workshop — for rooms in Lagos that deserve to feel like home.
            </p>
            <div
              className="animate-rise mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '280ms' }}
            >
              <Link to="/collection" className="btn btn-light btn-lg">
                Explore the Collection <ArrowRight size={17} />
              </Link>
              <Link to="/design" className="btn btn-brass-outline btn-lg">
                Design your piece <Ruler size={16} />
              </Link>
            </div>
          </div>

          <div
            className="animate-rise mt-12 flex flex-col gap-6 border-t border-cream/15 pt-6 sm:flex-row sm:items-end sm:justify-between lg:mt-16"
            style={{ animationDelay: '380ms' }}
          >
            <dl className="flex flex-wrap gap-x-10 gap-y-4">
              {site.stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-[1.9rem] leading-none text-cream">
                    {stat.value}
                    <span className="ml-0.5 text-[0.95rem] text-brass-light">{stat.suffix}</span>
                  </dd>
                  <dd className="mt-1.5 font-mono text-[0.64rem] tracking-[0.16em] text-cream/55 uppercase">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-center gap-5">
              <Link
                to="/contact"
                className="group hidden items-center gap-4 rounded-2xl border border-cream/15 bg-ink/35 px-5 py-3.5 backdrop-blur-md transition-colors hover:border-brass-light/60 sm:flex"
              >
                <span>
                  <span className="block font-mono text-[0.62rem] tracking-[0.18em] text-brass-light uppercase">
                    Next studio slots
                  </span>
                  <span className="mt-0.5 block font-display text-[1.15rem] text-cream">
                    {nextBookingLabel()}
                  </span>
                </span>
                <ArrowUpRight size={18} className="text-brass-light transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href="#collection"
                aria-label="Scroll to the collection"
                className="flex h-12 w-12 flex-none items-center justify-center rounded-full border border-cream/25 text-cream transition hover:bg-cream hover:text-ink"
              >
                <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="on-dark overflow-hidden border-y border-cream/10 bg-espresso py-4 text-cream/85">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10 hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {marqueeWords.map((word) => (
                <span
                  key={word}
                  className="flex items-center gap-10 font-mono text-[0.7rem] tracking-[0.22em] whitespace-nowrap uppercase"
                >
                  {word}
                  <span className="text-brass" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Featured collection ---------- */}
      <section id="collection" className="scroll-mt-24 bg-cream py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-clay">The Collection</p>
              <h2 className="mt-5 text-[clamp(2.4rem,5.2vw,4.4rem)]">
                Pieces we love to make <em className="accent-italic">— and live with.</em>
              </h2>
            </Reveal>
            <Reveal delay={100} className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-sm text-[0.96rem] leading-relaxed text-ink/62 md:text-right">
                Twelve designs, each one a starting point. Every piece can be resized, re-timbered and
                finished for your room.
              </p>
              <Link to="/collection" className="link-line text-clay">
                View all twelve pieces <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 90}>
                <ProductCard product={product} priority={i < 3} />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <Link to="/collection" className="btn btn-primary btn-lg">
              Explore the full collection <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Atelier / manifesto ---------- */}
      <section className="bg-bone py-20 md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <Reveal className="relative">
            <div className="img-zoom relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
              <img
                src={asset('images/atelier.webp')}
                alt="A craftsperson’s hands hand-planing a golden iroko board in the Iroko Woodworks workshop."
                className="h-full w-full object-cover"
                loading="lazy"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-2xl border border-cream/20 bg-ink/55 px-5 py-4 text-cream backdrop-blur-md">
                <p className="font-mono text-[0.62rem] tracking-[0.18em] text-brass-light uppercase">
                  Ogudu Workshop · Est. 2014
                </p>
                <p className="mt-1 font-display text-[1.45rem] leading-none">Fourteen hands. One bench.</p>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="absolute -top-5 -right-4 hidden h-28 w-28 items-center justify-center rounded-full border border-ink/10 bg-cream font-mono text-[0.6rem] tracking-[0.16em] text-clay uppercase sm:flex"
            >
              <span className="rotate-[-8deg]">Slow made</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow text-clay">The Atelier</p>
            <h2 className="mt-5 text-[clamp(2.3rem,4.8vw,4rem)]">
              We build slowly, <em className="accent-italic">so it stays for good.</em>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink/70">
              Iroko Woodworks began with one bench, a borrowed set of chisels and a simple conviction:
              Lagos deserves furniture as considered as anything imported. Twelve years on, we are
              fourteen makers who still cut our joints by hand, still visit the mills our timber comes
              from, and still sign every piece that leaves the workshop.
            </p>

            <div className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {values.map((value) => (
                <div key={value.title} className="border-t border-ink/12 pt-4">
                  <h3 className="flex items-center gap-2 font-display text-[1.22rem] leading-tight">
                    <Check size={15} className="flex-none text-clay" />
                    {value.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink/62">{value.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/atelier" className="btn btn-primary">
                Inside the atelier <ArrowRight size={16} />
              </Link>
              <Link to="/spaces" className="btn btn-outline">
                See completed spaces
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Design studio teaser ---------- */}
      <section className="on-dark relative overflow-hidden bg-ink py-20 text-cream md:py-28">
        <div
          aria-hidden="true"
          className="ring-wood pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-70"
        />
        <div className="wrap relative grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow text-brass-light">Design Studio</p>
            <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] text-cream">
              Your room. Your size. <em className="accent-italic text-brass-light">Your piece.</em>
            </h2>
            <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-cream/70">
              Most furniture asks you to fit your room around it. Ours starts with your measurements.
              Choose a piece, slide to your dimensions, pick your timber and finish, and watch the
              price and lead time update before your eyes.
            </p>

            <ul className="mt-8 space-y-4">
              {[
                { k: '01', t: 'Pick a piece & size', d: 'Dining tables, coffee tables, consoles and shelving walls — from 80 cm to 3.6 m.' },
                { k: '02', t: 'Choose timber & finish', d: 'Six species, four finishes, hand-cut edges and brass details.' },
                { k: '03', t: 'See an honest estimate', d: 'Indicative pricing and lead time as you go. Add it straight to your brief.' },
              ].map((step) => (
                <li key={step.k} className="flex gap-4 border-t border-cream/12 pt-4">
                  <span className="font-mono text-[0.7rem] tracking-[0.16em] text-brass-light">{step.k}</span>
                  <div>
                    <p className="font-display text-[1.2rem] leading-tight text-cream">{step.t}</p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-cream/60">{step.d}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/design" className="btn btn-clay btn-lg">
                Open the Design Studio <ArrowRight size={17} />
              </Link>
              <Link to="/commission" className="btn btn-brass-outline btn-lg">
                Commission a full room
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <Link
              to="/design"
              className="group block overflow-hidden rounded-[2rem] border border-cream/12 bg-cream text-ink shadow-[0_40px_100px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:-translate-y-1.5"
            >
              <span className="sr-only">Open the Design Studio with this example dining table: </span>
              <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-clay" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brass" />
                  <span className="h-2.5 w-2.5 rounded-full bg-moss" />
                </div>
                <p className="font-mono text-[0.64rem] tracking-[0.16em] text-ink/50 uppercase">
                  Design Studio · Live preview
                </p>
              </div>
              <div className="bg-[#f7f2e9] px-4 pt-4">
                <DesignPreview config={demoConfig} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                <div>
                  <p className="font-mono text-[0.62rem] tracking-[0.16em] text-clay uppercase">Example build</p>
                  <p className="mt-1 font-display text-[1.2rem] leading-tight">{designTitle(demoConfig)}</p>
                  <p className="mt-1 text-[0.8rem] text-ink/55">
                    Lead time {demoPrice.weeksMin}–{demoPrice.weeksMax} weeks · 260 × 100 cm
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/45 uppercase">Estimate</p>
                  <p className="font-display text-[1.7rem] leading-none tabular-nums">
                    {formatNaira(demoPrice.unit)}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-clay">
                    Try it yourself <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="bg-cream py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-clay">How it works</p>
              <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)]">
                From first note <em className="accent-italic">to final wax.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="max-w-sm text-[0.96rem] leading-relaxed text-ink/62 md:text-right">
                Five clear stages, one team, no surprises. You will always know what is happening and
                what comes next.
              </p>
            </Reveal>
          </div>

          <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.number} delay={i * 80} as="li" className="relative border-t-2 border-ink/12 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.72rem] tracking-[0.18em] text-clay">{step.number}</span>
                  <span className="rounded-full border border-ink/12 px-2.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-ink/50 uppercase">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.45rem] leading-[1.1]">{step.title}</h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink/62">{step.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-12 flex flex-wrap items-center gap-4">
            <Link to="/commission" className="btn btn-primary btn-lg">
              Start your brief <ArrowRight size={17} />
            </Link>
            <p className="text-[0.88rem] text-ink/55">
              Takes about five minutes. No deposit until you approve a written quote.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Wood library ---------- */}
      <section className="on-dark relative overflow-hidden bg-ink py-20 text-cream md:py-28">
        <div className="wrap relative">
          <WoodLibrary dark />
        </div>
      </section>

      {/* ---------- Spaces ---------- */}
      <section className="bg-cream py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-clay">Spaces</p>
              <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)]">
                Rooms we’ve <em className="accent-italic">quietly changed.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/spaces" className="link-line text-clay">
                Explore all spaces <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 100} className={i % 2 === 1 ? 'md:mt-14' : ''}>
                <Link to={`/spaces/${project.slug}`} className="group block">
                  <div className="img-zoom relative aspect-[16/11] overflow-hidden rounded-[1.75rem] bg-sand">
                    <img
                      src={asset(project.image)}
                      alt={project.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-cream/95 px-3 py-1 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase">
                      {project.category} · {project.year}
                    </span>
                    <span className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-5">
                    <div>
                      <p className="font-mono text-[0.66rem] tracking-[0.16em] text-clay uppercase">
                        {project.location} · {project.duration}
                      </p>
                      <h3 className="mt-2 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.05] transition-colors group-hover:text-clay">
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-md text-[0.92rem] leading-relaxed text-ink/62">
                        {project.subtitle}
                      </p>
                    </div>
                    <ArrowRight size={20} className="mt-1 flex-none text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-clay" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Testimonials ---------- */}
      <section className="bg-bone py-20 md:py-24">
        <div className="wrap">
          <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-clay">Client words</p>
              <h2 className="mt-5 max-w-2xl text-[clamp(2.2rem,4.6vw,3.8rem)]">
                Told best by the people <em className="accent-italic">who live with it.</em>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      {/* ---------- Journal ---------- */}
      <section className="bg-cream py-20 md:py-28">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-clay">From the Journal</p>
              <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)]">
                Notes from <em className="accent-italic">the bench.</em>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <Link to="/journal" className="link-line text-clay">
                Read the journal <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-3">
            {latestJournal.map((article, i) => (
              <Reveal key={article.slug} delay={i * 90}>
                <article className="group flex h-full flex-col">
                  <Link to={`/journal/${article.slug}`} className="img-zoom block aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-bone">
                    <img
                      src={asset(article.image)}
                      alt={article.imageAlt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="mt-5 flex items-center gap-3 font-mono text-[0.64rem] tracking-[0.14em] uppercase">
                    <span className="text-clay">{article.category}</span>
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    <span className="text-ink/45">{article.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[1.55rem] leading-[1.1]">
                    <Link to={`/journal/${article.slug}`} className="transition-colors group-hover:text-clay">
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-[0.9rem] leading-relaxed text-ink/62">
                    {article.excerpt}
                  </p>
                  <p className="mt-4 font-mono text-[0.64rem] tracking-[0.12em] text-ink/40 uppercase">
                    {formatDate(article.date)} · {article.author}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
