import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Logo } from './Logo';
import { Reveal } from './Reveal';

const exploreLinks = [
  { to: '/collection', label: 'The Collection' },
  { to: '/design', label: 'Design Studio' },
  { to: '/spaces', label: 'Spaces' },
  { to: '/journal', label: 'Journal' },
  { to: '/atelier', label: 'The Atelier' },
];

const serviceLinks = [
  { to: '/commission', label: 'Bespoke furniture' },
  { to: '/commission', label: 'Architectural joinery' },
  { to: '/commission', label: 'Trade & hospitality' },
  { to: '/contact', label: 'Studio consultation' },
  { to: '/atelier#faq', label: 'Questions & care' },
];

export function Footer() {
  const { content } = useContent();
  const site = content.site;
  return (
    <footer className="on-dark bg-ink text-cream">
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="ring-wood pointer-events-none absolute -top-40 -right-32 h-[520px] w-[520px] rounded-full opacity-70"
        />
        <div className="wrap relative grid gap-10 border-b border-cream/10 py-16 md:py-20 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-brass">Have a room in mind?</p>
            <h2 className="mt-5 max-w-[15ch] text-[clamp(2.5rem,5.4vw,4.6rem)] text-cream">
              Let’s make something <em className="accent-italic text-brass-light">worth keeping.</em>
            </h2>
          </Reveal>
          <Reveal delay={120} className="flex flex-col gap-5 lg:items-end">
            <p className="max-w-md text-[0.98rem] leading-relaxed text-cream/65 lg:text-right">
              Tell us about the room, the piece and how you want to live with it. We review every
              brief within two working days.
            </p>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link to="/commission" className="btn btn-clay">
                Start a brief <ArrowUpRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-brass-outline">
                Book a consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="wrap grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr]">
        <div>
          <Link to="/" className="inline-flex">
            <Logo inverted />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/60">
            {site.description}
          </p>
          <p className="mt-6 font-display text-lg text-cream/85 italic">
            Furniture with roots.
          </p>
        </div>

        <nav aria-label="Explore">
          <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.2em] text-brass uppercase">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-cream/70 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.2em] text-brass uppercase">
            Services
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            {serviceLinks.map((link) => (
              <li key={link.label}>
                <Link to={link.to} className="text-cream/70 transition-colors hover:text-cream">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-mono text-[0.66rem] font-medium tracking-[0.2em] text-brass uppercase">
            Visit &amp; write
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-cream/70">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-1 flex-none text-brass" />
              <span>
                {site.workshop}
                <br />
                {site.location}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={16} className="mt-1 flex-none text-brass" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-cream">
                {site.email}
              </a>
            </li>
          </ul>
          <ul className="mt-5 space-y-1.5 border-t border-cream/10 pt-5 text-sm text-cream/55">
            {site.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.76rem] text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Built by hand in Lagos, Nigeria.</p>
          <p className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.14em] uppercase">
            Solid timber · Quiet joinery <ArrowRight size={13} className="text-brass" /> Pieces made to be kept
          </p>
        </div>
      </div>
    </footer>
  );
}
