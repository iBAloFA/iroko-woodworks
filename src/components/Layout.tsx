import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { cn } from '../lib/utils';
import { BackToTop } from './BackToTop';
import { BriefDrawer } from './BriefDrawer';
import { Footer } from './Footer';
import { Header, HEADER_OFFSET_CLASS } from './Header';
import { SearchOverlay } from './SearchOverlay';
import { Toast } from './Toast';

export function Layout() {
  const { pathname, hash } = useLocation();
  const { setSearchOpen } = useStore();
  const isHome = pathname === '/';

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo(0, 0);
      }, 90);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-cream focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-lg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className={cn('flex-1 focus:outline-none', !isHome && HEADER_OFFSET_CLASS)}>
        <Outlet />
      </main>
      <Footer />
      <SearchOverlay />
      <BriefDrawer />
      <Toast />
      <BackToTop />
    </div>
  );
}
