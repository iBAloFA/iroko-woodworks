import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { asset } from '../lib/utils';

const quickLinks = [
  { to: '/collection', label: 'The Collection', note: 'Twelve made-to-order pieces' },
  { to: '/design', label: 'Design Studio', note: 'Configure your size and timber' },
  { to: '/spaces', label: 'Spaces', note: 'Rooms we have completed' },
  { to: '/journal', label: 'Journal', note: 'Notes from the bench' },
];

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you were looking for could not be found.');

  return (
    <section className="relative overflow-hidden bg-cream py-20 md:py-28">
      <div aria-hidden="true" className="ring-wood pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full opacity-50" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="eyebrow text-clay">Error 404</p>
          <p aria-hidden="true" className="mt-4 font-display text-[clamp(5rem,14vw,10rem)] leading-[0.8] tracking-[-0.04em] text-ink/45">
            404
          </p>
          <h1 className="-mt-6 text-[clamp(2.4rem,5.4vw,4.2rem)]">
            This page has left <em className="accent-italic">the workshop.</em>
          </h1>
          <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-ink/65">
            The link may be old, or the page may have been moved to a new home. Try one of these instead —
            or ask us and we’ll point you in the right direction.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-primary">
              Back to the home page <ArrowRight size={15} />
            </Link>
            <Link to="/collection" className="btn btn-outline">
              Explore the collection
            </Link>
          </div>
        </div>

        <div className="grid gap-3">
          {quickLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="group flex items-center gap-5 rounded-2xl border border-ink/10 bg-[#fbf8f2] px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_14px_35px_rgba(23,19,15,0.08)]"
              style={{ animation: `rise-in 0.6s var(--ease-out-expo) ${i * 70}ms both` }}
            >
              <span className="img-zoom h-14 w-14 flex-none overflow-hidden rounded-xl bg-bone">
                <img src={asset('images/wood-library.webp')} alt="" className="h-full w-full object-cover" loading="lazy" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-[1.3rem] leading-tight transition-colors group-hover:text-clay">
                  {link.label}
                </span>
                <span className="mt-0.5 block text-[0.82rem] text-ink/55">{link.note}</span>
              </span>
              <ArrowRight size={17} className="flex-none text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-clay" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
