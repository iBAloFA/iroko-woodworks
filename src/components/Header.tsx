import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useBodyLock, useStore } from '../context/StoreContext';
import { nextBookingLabel } from '../data/site';
import { cn } from '../lib/utils';
import { Logo } from './Logo';

export const navLinks = [
  { to: '/collection', label: 'Collection', index: '01' },
  { to: '/design', label: 'Design Studio', index: '02' },
  { to: '/spaces', label: 'Spaces', index: '03' },
  { to: '/atelier', label: 'Atelier', index: '04' },
  { to: '/journal', label: 'Journal', index: '05' },
];

export const HEADER_OFFSET_CLASS = 'pt-[104px] md:pt-[112px]';

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, setBriefOpen, setSearchOpen } = useStore();
  const { content } = useContent();
  const site = content.site;
  const closeRef = useRef<HTMLButtonElement | null>(null);

  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useBodyLock(menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color,box-shadow] duration-500',
          solid
            ? 'border-b border-ink/10 bg-cream/92 text-ink shadow-[0_10px_40px_rgba(23,19,15,0.06)] backdrop-blur-xl'
            : 'border-b border-transparent text-cream',
        )}
      >
        <div
          className={cn(
            'border-b text-[0.68rem] transition-colors duration-500',
            solid
              ? 'border-cream/10 bg-ink text-cream/75'
              : 'border-cream/10 bg-ink/45 text-cream/85 backdrop-blur-sm',
          )}
        >
          <div className="wrap flex h-9 items-center justify-between gap-4 font-mono tracking-[0.13em] uppercase">
            <p className="flex items-center gap-2 truncate">
              <span className="hidden h-1.5 w-1.5 flex-none rounded-full bg-brass sm:inline-block" />
              Made to order in Lagos · Free material consultation
            </p>
            <p className="hidden shrink-0 items-center gap-2 md:flex">
              Next studio slots: <span className="text-brass-light">{nextBookingLabel()}</span>
            </p>
          </div>
        </div>

        <div className="wrap flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          <Link to="/" className="shrink-0">
            <Logo inverted={!solid} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-[0.86rem] font-semibold tracking-[0.01em] transition-colors',
                    solid
                      ? isActive
                        ? 'text-clay'
                        : 'text-ink/72 hover:text-ink'
                      : isActive
                        ? 'text-brass-light'
                        : 'text-cream/80 hover:text-cream',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={cn(
                        'absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-4 rounded-full transition-all duration-300',
                        isActive ? 'opacity-100' : 'opacity-0',
                        solid ? 'bg-clay' : 'bg-brass-light',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search the site"
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors',
                solid ? 'text-ink/75 hover:bg-ink/6 hover:text-ink' : 'text-cream/85 hover:bg-cream/12 hover:text-cream',
              )}
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={() => setBriefOpen(true)}
              className={cn(
                'relative flex h-10 items-center gap-2 rounded-full px-3 transition-colors',
                solid ? 'text-ink/80 hover:bg-ink/6 hover:text-ink' : 'text-cream/90 hover:bg-cream/12 hover:text-cream',
              )}
            >
              <span className="sr-only">Brief </span>
              <ShoppingBag size={18} aria-hidden="true" />
              <span aria-hidden="true" className="hidden text-[0.82rem] font-semibold sm:inline">
                Brief
              </span>
              <span
                data-testid="brief-count"
                className={cn(
                  'flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[0.65rem] font-semibold transition-colors',
                  count > 0
                    ? 'bg-clay text-cream'
                    : solid
                      ? 'bg-ink/10 text-ink/70'
                      : 'bg-cream/18 text-cream/85',
                )}
              >
                {count}
              </span>
              <span className="sr-only"> {count === 1 ? 'item' : 'items'}</span>
            </button>

            <Link
              to="/commission"
              className={cn(
                'btn btn-sm ml-1 hidden md:inline-flex',
                solid ? 'btn-primary' : 'btn-light',
              )}
            >
              Start a brief
              <ArrowUpRight size={15} />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden',
                solid ? 'text-ink hover:bg-ink/6' : 'text-cream hover:bg-cream/12',
              )}
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="animate-fade fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-ink text-cream"
        >
          <div className="wrap flex h-[68px] flex-none items-center justify-between md:h-[76px]">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <Logo inverted />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:bg-cream/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="wrap flex flex-1 flex-col justify-between gap-10 pt-6 pb-10">
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link, i) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-baseline justify-between border-b border-cream/10 py-4 transition-colors',
                      isActive ? 'text-brass-light' : 'text-cream hover:text-brass-light',
                    )
                  }
                  style={{ animation: `rise-in 0.6s var(--ease-out-expo) ${80 + i * 55}ms both` }}
                >
                  <span className="font-display text-[2.1rem] leading-none tracking-[-0.02em]">
                    {link.label}
                  </span>
                  <span className="font-mono text-[0.68rem] tracking-[0.2em] text-cream/40">
                    {link.index}
                  </span>
                </NavLink>
              ))}
            </nav>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2 text-sm text-cream/65">
                <p className="font-mono text-[0.66rem] tracking-[0.2em] text-brass uppercase">Workshop</p>
                <p>{site.workshop}</p>
                <p>{site.email}</p>
                <p>{site.hours[0]}</p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  to="/commission"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-clay w-full justify-between"
                >
                  Start a brief <ArrowRight size={16} />
                </Link>
                <Link
                  to="/design"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-brass-outline w-full justify-between"
                >
                  Open the Design Studio <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
