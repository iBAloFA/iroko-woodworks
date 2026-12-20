import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { Reveal } from '../components/Reveal';
import { Testimonials } from '../components/Testimonials';
import { WoodLibrary } from '../components/WoodLibrary';
import { useContent } from '../context/ContentContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../lib/utils';

const materialNotes = [
  {
    title: 'Finishes we trust',
    body: 'Plant-based hardwax oils, natural waxes, water-based lacquers and low-VOC reactive stains. Nothing that off-gasses in your bedroom, and nothing we wouldn’t use in our own homes.',
  },
  {
    title: 'Waste becomes something',
    body: 'Offcuts become stools, chopping boards, sample tiles and bench jigs. Sawdust goes to a farm in Ogun State for composting; shavings go to a local baker for his oven.',
  },
  {
    title: 'Repair before replace',
    body: 'Every piece is designed to be re-oiled, re-glued and re-tightened. Our aftercare visits exist so a scuff or a loose peg is a Tuesday afternoon fix — not the end of a table.',
  },
];

export function AtelierPage() {
  const { content } = useContent();
  const { faqs, milestones, teamRoles, values, site } = content;
  usePageMeta(
    'The Atelier',
    'Inside Iroko Woodworks — fourteen makers in Ogudu, Lagos. Our story, our values, the Wood Library, our team and answers to common questions.',
  );

  return (
    <>
      {/* Head */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-10 md:pt-14 md:pb-12">
        <div aria-hidden="true" className="ring-wood pointer-events-none absolute -top-28 right-[-8%] h-[380px] w-[380px] rounded-full opacity-60" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
            <Link to="/" className="hover:text-clay">Home</Link>
            <span className="mx-2.5" aria-hidden="true">/</span>
            <span className="text-ink/75">Atelier</span>
          </nav>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <p className="eyebrow text-clay">The Atelier</p>
              <h1 className="mt-4 text-[clamp(2.6rem,5.8vw,4.9rem)]">
                Fourteen hands, one bench, <em className="accent-italic">twelve years.</em>
              </h1>
            </div>
            <p className="max-w-lg text-[0.98rem] leading-relaxed text-ink/65">
              Iroko Woodworks is a family-sized furniture studio in Ogudu, Lagos. We design, build and finish
              every piece under one roof — and we’d love for you to see where it happens.
            </p>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <section className="bg-cream pt-8 md:pt-10">
        <div className="wrap">
          <figure className="img-zoom relative overflow-hidden rounded-[2rem] bg-sand">
            <img
              src={asset('images/atelier.webp')}
              alt="Hands hand-planing a golden iroko board in the Iroko Woodworks atelier, with chisels and mallets blurred in the background."
              className="aspect-[16/10] w-full object-cover md:aspect-[21/9]"
              fetchPriority="high"
            />
            <figcaption className="absolute right-5 bottom-5 left-5 flex flex-wrap items-end justify-between gap-3 sm:right-8 sm:bottom-8 sm:left-8">
              <span className="rounded-full bg-ink/60 px-4 py-2 font-mono text-[0.64rem] tracking-[0.16em] text-cream uppercase backdrop-blur">
                Hand-planing iroko · Ogudu Workshop
              </span>
              <span className="hidden rounded-full bg-cream/95 px-4 py-2 font-mono text-[0.64rem] tracking-[0.16em] text-ink uppercase sm:inline-block">
                Est. 2014
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-clay">Our story</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
              It started with a borrowed set of chisels.
            </h2>
            <div className="mt-8 rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-6">
              <p className="font-display text-[1.35rem] leading-snug italic text-ink/85">
                “We build furniture the way our grandfathers did — slowly, honestly, and to be repaired rather
                than replaced.”
              </p>
              <div className="mt-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-[0.95rem] text-brass-light">
                  AO
                </span>
                <div>
                  <p className="text-[0.88rem] font-semibold text-ink">Adeyemi Ogunlana</p>
                  <p className="text-[0.76rem] text-ink/55">Founder &amp; Lead Maker</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="space-y-5 text-[1.02rem] leading-[1.85] text-ink/72">
            <p>
              In 2014, Adeyemi Ogunlana moved back to Lagos from a decade of carpentry in Cape Town and set up a
              single bench in his father’s old shed in Ogudu. The first commission was a dining table for a
              neighbour — still in use today, now with a dozen years of Sunday lunches rubbed into its top.
            </p>
            <p>
              Word travelled the way it does in Lagos: through WhatsApp groups, church pews and friends who
              visited other friends’ dining rooms. By 2017 the shed had become a workshop, and a family in Ikoyi
              had asked us to furnish an entire apartment. By 2020 we had launched a paid three-year apprentice
              programme so that young makers could learn joinery properly, on real client work, with a job at
              the end of it.
            </p>
            <p>
              Today Iroko Woodworks is fourteen people — designers, joiners, finishers and installers — and we
              still work the old way: drawings first, joints cut by hand, timber dried and checked in our own
              store, and every piece signed by the maker who led it. We take on a limited number of commissions
              each season so that each one gets the bench time it deserves.
            </p>
            <p>
              We are not the cheapest furniture you will find in Lagos, and we are honest about that. What we
              promise is simple: a piece that fits your room, respects its tree, and will still be worth
              repairing in thirty years.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="on-dark bg-ink py-12 text-cream md:py-14">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {site.stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 70}>
              <p className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-none text-cream">
                {stat.value}
                <span className="ml-1 text-[1.1rem] text-brass-light">{stat.suffix}</span>
              </p>
              <p className="mt-2 font-mono text-[0.66rem] tracking-[0.16em] text-cream/55 uppercase">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-16 md:py-24">
        <div className="wrap">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-clay">What we believe</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)]">
              Four principles, <em className="accent-italic">held at the bench.</em>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={(i % 2) * 90} className="border-t-2 border-ink/12 pt-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[1.55rem] leading-tight">{value.title}</h3>
                  <span className="font-mono text-[0.68rem] tracking-[0.16em] text-clay">0{i + 1}</span>
                </div>
                <p className="mt-3 max-w-lg text-[0.94rem] leading-relaxed text-ink/65">{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="bg-bone py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.36fr_0.64fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-clay">Milestones</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)]">A dozen years, told quickly.</h2>
            <p className="mt-4 max-w-sm text-[0.94rem] leading-relaxed text-ink/60">
              We measure our history less in plaques than in pieces still in daily use across the country.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="divide-y divide-ink/12 border-y border-ink/12">
              {milestones.map((m) => (
                <li key={m.year} className="grid gap-2 py-6 sm:grid-cols-[5.5rem_1fr] sm:gap-6">
                  <span className="font-mono text-[0.8rem] font-semibold tracking-[0.12em] text-clay">{m.year}</span>
                  <div>
                    <h3 className="font-display text-[1.4rem] leading-tight">{m.title}</h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink/65">{m.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Wood library light */}
      <section className="bg-cream py-16 md:py-24">
        <div className="wrap">
          <WoodLibrary />
        </div>
      </section>

      {/* Materials */}
      <section className="bg-bone py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <figure className="img-zoom overflow-hidden rounded-[2rem] bg-sand">
              <img
                src={asset('images/joint.webp')}
                alt="Macro view of an iroko mortise-and-tenon joint finished with a brushed-brass bow-tie key."
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow text-clay">Materials &amp; conscience</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)]">
              What we put on the wood, <em className="accent-italic">and back into the world.</em>
            </h2>
            <div className="mt-8 space-y-6">
              {materialNotes.map((note) => (
                <div key={note.title} className="flex gap-4 border-t border-ink/12 pt-4">
                  <Check size={17} className="mt-1 flex-none text-clay" />
                  <div>
                    <h3 className="font-display text-[1.3rem] leading-tight">{note.title}</h3>
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink/65">{note.body}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/journal/sourcing-hardwoods-with-a-clear-conscience" className="link-line mt-7 text-clay">
              Read how we source timber <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Team */}
      <section className="bg-cream py-16 md:py-24">
        <div className="wrap">
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow text-clay">The team</p>
              <h2 className="mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)]">
                Fourteen people. <em className="accent-italic">No subcontractors.</em>
              </h2>
            </div>
            <p className="max-w-sm text-[0.94rem] leading-relaxed text-ink/62 md:text-right">
              Designers, makers, finishers and installers all work under one roof — so the person who drew
              your piece can walk you to the bench where it’s being built.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {teamRoles.map((role, i) => (
              <Reveal key={role.title} delay={i * 80} className="flex h-full flex-col rounded-[1.6rem] border border-ink/10 bg-[#fbf8f2] p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink font-display text-[1.1rem] text-brass-light">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-[1.45rem] leading-tight">{role.title}</h3>
                <p className="mt-1 font-mono text-[0.64rem] tracking-[0.14em] text-clay uppercase">{role.count}</p>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-ink/62">{role.body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 flex flex-col items-start gap-4 rounded-[1.6rem] border border-dashed border-ink/20 bg-bone/40 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-[0.94rem] leading-relaxed text-ink/70">
              <span className="font-semibold text-ink">Hiring, always.</span> Our three-year apprentice
              programme is paid from day one and takes on two new makers each year. If you have hands and
              patience, write to us.
            </p>
            <Link to="/contact" className="btn btn-outline btn-sm flex-none">
              Introduce yourself <ArrowUpRight size={14} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-bone py-16 md:py-20">
        <div className="wrap">
          <Reveal className="mb-9">
            <p className="eyebrow text-clay">Client words</p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2rem,4vw,3.2rem)]">
              Don’t take our word for it. <em className="accent-italic">Take theirs.</em>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <Testimonials />
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-28 bg-cream py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow text-clay">Questions &amp; answers</p>
            <h2 className="mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)]">The things people ask us most.</h2>
            <p className="mt-4 max-w-sm text-[0.94rem] leading-relaxed text-ink/62">
              Can’t find your question? A real person answers every message, usually within one working day.
            </p>
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <Link to="/contact" className="btn btn-primary btn-sm">
                Ask us anything <ArrowRight size={14} />
              </Link>
              <Link to="/commission" className="btn btn-outline btn-sm">
                Start a brief
              </Link>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <Accordion items={faqs.map((f) => ({ title: f.question, content: f.answer }))} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="bg-bone py-14 md:py-16">
        <div className="wrap">
          <Reveal className="on-dark relative flex flex-col items-start gap-6 overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-cream sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div aria-hidden="true" className="ring-wood pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full opacity-70" />
            <div className="relative">
              <p className="eyebrow text-brass-light">Come and see for yourself</p>
              <p className="mt-4 max-w-xl font-display text-[clamp(1.8rem,3.4vw,2.7rem)] leading-[1.05]">
                The workshop smells of iroko and sawdust. <em className="accent-italic text-brass-light">You’re welcome to visit.</em>
              </p>
              <p className="mt-3 flex items-center gap-2 text-[0.9rem] text-cream/65">
                <MapPin size={15} className="text-brass-light" /> {site.workshop}
              </p>
            </div>
            <div className="relative flex flex-none flex-wrap gap-3">
              <Link to="/contact?mode=consult" className="btn btn-light">
                Book a visit <ArrowRight size={15} />
              </Link>
              <Link to="/contact" className="btn btn-brass-outline">
                Send a message
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
