import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Eye, EyeOff, Lock, LockOpen, ShieldCheck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { AdminData } from '../components/admin/AdminData';
import { AdminExtras } from '../components/admin/AdminExtras';
import { AdminJournal } from '../components/admin/AdminJournal';
import { AdminMedia } from '../components/admin/AdminMedia';
import { AdminOverview } from '../components/admin/AdminOverview';
import { AdminProducts } from '../components/admin/AdminProducts';
import { AdminProjects } from '../components/admin/AdminProjects';
import { AdminSite } from '../components/admin/AdminSite';
import { AdminWoods } from '../components/admin/AdminWoods';
import { adminTabs, isAdminTab, type AdminTab } from '../components/admin/types';
import { useContent } from '../context/ContentContext';
import { isAdminSessionActive, lockAdminSession, unlockAdminSession } from '../lib/admin';
import { cn } from '../lib/utils';

function useAdminHead() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Content Studio · Iroko Woodworks';
    const existing = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (existing) {
      const previousContent = existing.content;
      existing.content = 'noindex,nofollow';
      return () => {
        document.title = previousTitle;
        existing.content = previousContent;
      };
    }
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex,nofollow';
    document.head.appendChild(meta);
    return () => {
      document.title = previousTitle;
      meta.remove();
    };
  }, []);
}

function PasscodeGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (unlockAdminSession(code)) {
      setError('');
      onUnlock();
    } else {
      setError('That passcode is not correct. Check the project README for the default or your configured VITE_ADMIN_PASSCODE.');
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-bone px-5 py-16 text-ink">
      <div className="w-full max-w-md rounded-[1.75rem] border border-ink/10 bg-[#fbf8f2] p-7 shadow-[0_24px_60px_-30px_rgba(43,27,16,0.35)] sm:p-9">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-clay/12 text-clay">
            <ShieldCheck size={21} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[0.64rem] tracking-[0.18em] text-clay uppercase">Iroko Woodworks</p>
            <h1 className="font-display text-[1.8rem] leading-tight">Content Studio</h1>
          </div>
        </div>
        <p className="mt-5 text-[0.9rem] leading-relaxed text-ink/65">
          Enter the studio passcode to edit the website, upload photography and publish content updates.
        </p>
        <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
          <label className="block">
            <span className="field-label">Passcode</span>
            <div className="relative">
              <input
                type={show ? 'text' : 'password'}
                className="field pr-12"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);
                  if (error) setError('');
                }}
                autoComplete="current-password"
                autoFocus
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'admin-passcode-error' : undefined}
                data-testid="admin-passcode"
              />
              <button
                type="button"
                onClick={() => setShow((current) => !current)}
                className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-ink/50 transition hover:bg-ink/5 hover:text-ink"
                aria-label={show ? 'Hide passcode' : 'Show passcode'}
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>
          {error && (
            <p id="admin-passcode-error" role="alert" className="field-error">
              {error}
            </p>
          )}
          <button type="submit" className="btn btn-primary w-full justify-center" data-testid="admin-unlock">
            <LockOpen size={15} /> Unlock studio
          </button>
        </form>
        <p className="mt-5 text-[0.76rem] leading-relaxed text-ink/50">
          First time here? The default passcode is listed in the project README; set{' '}
          <code className="rounded bg-ink/6 px-1.5 py-0.5 font-mono text-[0.72rem]">VITE_ADMIN_PASSCODE</code> before
          building to change it. This page is hidden from the public site and is not indexed.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-clay hover:text-clay-dark"
        >
          Back to the public site <ArrowUpRight size={14} />
        </Link>
      </div>
    </main>
  );
}

const savePill: Record<string, { label: string; className: string }> = {
  idle: { label: 'No local changes', className: 'border-ink/15 text-ink/55' },
  saving: { label: 'Saving…', className: 'border-amber-700/25 text-amber-900 bg-amber-50' },
  saved: { label: 'Draft saved', className: 'border-moss/30 text-ink bg-[#eef3e9]' },
  error: { label: 'Save failed', className: 'border-red-900/25 text-red-900 bg-red-50' },
};

const tabLabel = (tab: AdminTab) => adminTabs.find((item) => item.id === tab)?.label ?? 'Overview';

export function AdminPage() {
  const [unlocked, setUnlocked] = useState(() => isAdminSessionActive());
  const [params, setParams] = useSearchParams();
  const tabParam = params.get('tab');
  const tab: AdminTab = isAdminTab(tabParam) ? tabParam : 'overview';
  const { saveStatus, hasDraft, source } = useContent();

  useAdminHead();

  useEffect(() => {
    if (!unlocked && isAdminSessionActive()) setUnlocked(true);
  }, [unlocked]);

  const setTab = (next: AdminTab) => {
    const nextParams = new URLSearchParams(params);
    if (next === 'overview') nextParams.delete('tab');
    else nextParams.set('tab', next);
    setParams(nextParams, { replace: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const lock = () => {
    lockAdminSession();
    setUnlocked(false);
  };

  if (!unlocked) {
    return <PasscodeGate onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <div className="min-h-screen bg-bone text-ink">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-[0.82rem] focus:text-cream"
      >
        Skip to admin content
      </a>
      <header className="sticky top-0 z-30 border-b border-ink/10 bg-[#fbf8f2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-clay font-display text-[1.05rem] text-cream">
              I
            </span>
            <div className="leading-tight">
              <p className="font-mono text-[0.6rem] tracking-[0.16em] text-clay uppercase">Iroko Woodworks</p>
              <p className="font-display text-[1.2rem] text-ink">Content Studio</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'rounded-full border px-3 py-1 font-mono text-[0.66rem] tracking-[0.06em] uppercase',
                savePill[saveStatus].className,
              )}
              role="status"
              aria-live="polite"
              data-testid="admin-save-status"
            >
              {savePill[saveStatus].label}
            </span>
            <Link to="/" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
              View site <ArrowUpRight size={14} />
            </Link>
            <button type="button" onClick={lock} className="btn btn-outline btn-sm" data-testid="admin-lock">
              <Lock size={14} /> Lock
            </button>
          </div>
        </div>
        <nav
          aria-label="Admin sections"
          className="mx-auto max-w-7xl px-4 pb-3 sm:px-6"
        >
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Content sections"
          >
            {adminTabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`admin-tab-${item.id}`}
                  aria-selected={active}
                  aria-controls="admin-panel"
                  onClick={() => setTab(item.id)}
                  data-testid={`admin-tab-${item.id}`}
                  className={cn(
                    'flex-none rounded-full border px-3.5 py-1.5 text-[0.8rem] font-semibold transition-colors',
                    active
                      ? 'border-ink bg-ink text-cream'
                      : 'border-ink/12 bg-transparent text-ink/65 hover:border-clay/40 hover:text-ink',
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main
        id="admin-main"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8"
      >
        <h1 className="sr-only">Content Studio — {tabLabel(tab)}</h1>
        <div id="admin-panel" role="tabpanel" aria-labelledby={`admin-tab-${tab}`}>
          {source === 'draft' && hasDraft && tab !== 'data' && tab !== 'overview' && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-700/20 bg-amber-50 px-4 py-3 text-[0.82rem] text-amber-950">
              <span>
                You are editing a local draft. Publish it by exporting <code className="font-mono">content.json</code> and
                committing it to the site.
              </span>
              <button
                type="button"
                onClick={() => setTab('data')}
                className="font-semibold text-clay underline underline-offset-2 hover:text-clay-dark"
              >
                Publish &amp; Backup
              </button>
            </div>
          )}

          {tab === 'overview' && <AdminOverview onNavigate={setTab} />}
          {tab === 'site' && <AdminSite />}
          {tab === 'products' && <AdminProducts />}
          {tab === 'spaces' && <AdminProjects />}
          {tab === 'journal' && <AdminJournal />}
          {tab === 'extras' && <AdminExtras />}
          {tab === 'woods' && <AdminWoods />}
          {tab === 'media' && <AdminMedia />}
          {tab === 'data' && <AdminData />}
        </div>
      </main>

      <footer className="mx-auto max-w-7xl px-4 pb-8 text-[0.76rem] text-ink/45 sm:px-6">
        Content Studio saves to this browser only. Publish by exporting content.json and committing it — see Publish &amp;
        Backup. Static-host gate: not server-side authentication.
      </footer>
    </div>
  );
}
