import { ArrowUpRight, BookOpen, Boxes, FileText, Home, Image, Layers, Palette, Pencil, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent, type SaveStatus } from '../../context/ContentContext';
import { contentSizeBytes } from '../../lib/content';
import { formatBytes } from '../../lib/media';
import { asset } from '../../lib/utils';
import { AdminNotice, AdminPanel } from './AdminKit';
import type { AdminTab } from './types';

const sourceCopy = {
  defaults: {
    label: 'Built-in defaults',
    detail: 'This browser has no published content.json and no local draft. The site ships with the original Iroko content.',
  },
  published: {
    label: 'Published snapshot',
    detail: 'Visitors are seeing the published content.json committed to the site. Your local draft is clean.',
  },
  draft: {
    label: 'Local draft',
    detail: 'You are viewing edits saved only in this browser. Export and commit content.json to publish them for everyone.',
  },
} as const;

const saveCopy: Record<SaveStatus, string> = {
  idle: 'No pending changes',
  saving: 'Saving local draft…',
  saved: 'Draft saved',
  error: 'Could not save local draft',
};

export function AdminOverview({ onNavigate }: { onNavigate: (tab: AdminTab) => void }) {
  const { content, source, hasDraft, saveStatus, storageKind, hydrated } = useContent();
  const {
    site,
    home,
    products,
    projects,
    journal,
    woods,
    media,
    testimonials,
    faqs,
    values,
    processSteps,
    teamRoles,
    milestones,
    trustLogos,
  } = content;

  const featuredProducts = products.filter((p) => p.featured).length;
  const featuredProjects = projects.filter((p) => p.featured).length;
  const featuredJournal = journal.filter((a) => a.featured).length;
  const featuredImage = journal.find((a) => a.featured)?.image ?? home.heroImage ?? journal[0]?.image ?? '';
  const size = contentSizeBytes(content);

  const stats: { tab: AdminTab; label: string; value: string; hint: string; icon: typeof Boxes }[] = [
    {
      tab: 'products',
      label: 'Collection pieces',
      value: String(products.length),
      hint: `${featuredProducts} featured on home`,
      icon: Boxes,
    },
    {
      tab: 'spaces',
      label: 'Spaces & case studies',
      value: String(projects.length),
      hint: `${featuredProjects} featured on home`,
      icon: Layers,
    },
    {
      tab: 'journal',
      label: 'Journal stories',
      value: String(journal.length),
      hint: `${featuredJournal} featured at the top`,
      icon: BookOpen,
    },
    {
      tab: 'woods',
      label: 'Timbers',
      value: String(woods.length),
      hint: `${woods.filter((w) => w.configurator).length} in the Design Studio`,
      icon: Palette,
    },
    {
      tab: 'media',
      label: 'Media library',
      value: String(media.length),
      hint: `${formatBytes(media.reduce((sum, item) => sum + (item.size ?? 0), 0))} uploaded`,
      icon: Image,
    },
    {
      tab: 'extras',
      label: 'Extras',
      value: `${testimonials.length + faqs.length + values.length + processSteps.length + teamRoles.length + milestones.length + trustLogos.length}`,
      hint: `${testimonials.length} quotes · ${faqs.length} FAQs · ${trustLogos.length} partner names`,
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <AdminPanel
          title="Welcome back"
          description="Everything on the public site is editable here — copy, prices, imagery, timbers, stories and the homepage hero."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <QuickAction
              icon={Home}
              label="Site & homepage"
              hint="Brand details, hero headline, hero image, marquee and category intros."
              onClick={() => onNavigate('site')}
              testId="quick-site"
            />
            <QuickAction
              icon={Boxes}
              label="Collection pieces"
              hint="Add, re-price, re-photograph or retire anything in the collection."
              onClick={() => onNavigate('products')}
              testId="quick-products"
            />
            <QuickAction
              icon={Upload}
              label="Upload media"
              hint="Drop in new photography — it is compressed automatically."
              onClick={() => onNavigate('media')}
              testId="quick-media"
            />
            <QuickAction
              icon={Pencil}
              label="Publish & backup"
              hint="Export content.json, import a backup or reset your draft."
              onClick={() => onNavigate('data')}
              testId="quick-data"
            />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4 text-[0.82rem] text-ink/60">
            <Link to="/" className="btn btn-outline btn-sm" target="_blank" rel="noreferrer">
              Open public site <ArrowUpRight size={14} />
            </Link>
            <span>
              {site.name} · {site.email}
            </span>
          </div>
        </AdminPanel>

        <div className="space-y-4">
          <AdminPanel title="Publishing status">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 flex-none items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-bone">
                {featuredImage ? (
                  <img src={asset(featuredImage)} alt="" className="h-full w-full object-cover" />
                ) : (
                  <Image size={20} className="text-ink/40" aria-hidden="true" />
                )}
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-ink">{sourceCopy[source].label}</p>
                <p className="mt-1 text-[0.82rem] leading-relaxed text-ink/60">{sourceCopy[source].detail}</p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-ink/10 pt-4 text-[0.8rem]">
              <div>
                <dt className="text-ink/50">Local draft</dt>
                <dd className="mt-0.5 font-semibold text-ink">{hasDraft ? 'Saved in this browser' : 'None yet'}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Storage</dt>
                <dd className="mt-0.5 font-semibold text-ink">
                  {storageKind === 'indexeddb' ? 'IndexedDB' : storageKind === 'localstorage' ? 'localStorage' : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-ink/50">Save status</dt>
                <dd className="mt-0.5 font-semibold text-ink">{saveCopy[saveStatus]}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Snapshot size</dt>
                <dd className="mt-0.5 font-semibold text-ink">{formatBytes(size)}</dd>
              </div>
            </dl>
          </AdminPanel>

          {hasDraft && source === 'draft' && (
            <AdminNotice tone="warn">
              <span className="font-semibold">Unpublished changes.</span> These edits are only visible in this browser.
              Go to{' '}
              <button
                type="button"
                className="font-semibold text-clay underline underline-offset-2 hover:text-clay-dark"
                onClick={() => onNavigate('data')}
              >
                Publish &amp; Backup
              </button>{' '}
              to export content.json and publish them for everyone.
            </AdminNotice>
          )}
          {!hydrated && <AdminNotice>Loading published content and your local draft…</AdminNotice>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => (
          <button
            key={stat.tab + stat.label}
            type="button"
            onClick={() => onNavigate(stat.tab)}
            className="group rounded-[1.5rem] border border-ink/10 bg-[#fbf8f2] p-5 text-left transition hover:border-clay/40 hover:bg-white"
            data-testid={`overview-stat-${stat.tab}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-clay/10 text-clay">
                <stat.icon size={18} aria-hidden="true" />
              </span>
              <ArrowUpRight size={16} className="text-ink/30 transition group-hover:text-clay" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-[2.2rem] leading-none text-ink">{stat.value}</p>
            <p className="mt-1.5 text-[0.88rem] font-semibold text-ink">{stat.label}</p>
            <p className="mt-0.5 text-[0.78rem] text-ink/55">{stat.hint}</p>
          </button>
        ))}
      </div>

      <AdminPanel
        title="Admin shortcuts"
        description="Jump straight to the sections people update most often."
      >
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['site', 'Homepage hero'],
              ['products', 'Collection'],
              ['spaces', 'Spaces'],
              ['journal', 'Journal'],
              ['extras', 'Testimonials & FAQs'],
              ['woods', 'Timbers'],
              ['media', 'Media'],
              ['data', 'Publish & Backup'],
            ] as [AdminTab, string][]
          ).map(([tab, label]) => (
            <button
              key={tab}
              type="button"
              onClick={() => onNavigate(tab)}
              className="chip"
              data-testid={`shortcut-${tab}`}
            >
              {label}
            </button>
          ))}
        </div>
      </AdminPanel>
    </div>
  );
}

function QuickAction({
  icon: Icon,
  label,
  hint,
  onClick,
  testId,
}: {
  icon: typeof Home;
  label: string;
  hint: string;
  onClick: () => void;
  testId: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-start gap-3 rounded-2xl border border-ink/10 bg-cream/60 p-4 text-left transition hover:border-clay/40 hover:bg-white"
      data-testid={testId}
    >
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-clay/10 text-clay">
        <Icon size={17} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.9rem] font-semibold text-ink">{label}</span>
        <span className="mt-0.5 block text-[0.78rem] leading-relaxed text-ink/55">{hint}</span>
      </span>
    </button>
  );
}
