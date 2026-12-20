import { useRef, useState } from 'react';
import { AlertTriangle, Check, Copy, Download, RotateCcw, Upload } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { contentJson, contentSizeBytes, countMediaUsage } from '../../lib/content';
import { formatBytes } from '../../lib/media';
import { copyText, downloadFile } from '../../lib/utils';
import { AdminNotice, AdminPanel, SmallButton } from './AdminKit';

type Feedback = { tone: 'success' | 'warn' | 'info'; message: string } | null;

const sourceLabels = {
  defaults: 'Built-in defaults',
  published: 'Published content.json',
  draft: 'Local draft (unpublished)',
} as const;

const storageLabels = {
  indexeddb: 'IndexedDB',
  localstorage: 'localStorage fallback',
  none: 'Not saved yet',
} as const;

export function AdminData() {
  const {
    content,
    published,
    source,
    hasDraft,
    saveStatus,
    storageKind,
    importContent,
    resetDraft,
    resetToDefaults,
  } = useContent();
  const importRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);

  const exported = contentJson(content);
  const size = contentSizeBytes(content);
  const mediaCount = content.media.length;
  const usedMedia = content.media.filter((item) => countMediaUsage(content, item.src) > 0).length;

  const handleExport = () => {
    downloadFile('content.json', exported, 'application/json;charset=utf-8');
    setFeedback({
      tone: 'success',
      message: 'content.json downloaded. Commit it to public/content.json and rebuild to publish (steps below).',
    });
  };

  const handleCopy = async () => {
    const ok = await copyText(exported);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      setFeedback({ tone: 'success', message: 'The full content JSON was copied to your clipboard.' });
    } else {
      setFeedback({ tone: 'warn', message: 'Clipboard access was blocked. Use Download instead.' });
    }
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setFeedback(null);
    try {
      const raw = await file.text();
      let parsed: unknown;
      try {
        parsed = JSON.parse(raw);
      } catch {
        setFeedback({ tone: 'warn', message: 'That file is not valid JSON. Check it was exported from this admin.' });
        return;
      }
      const result = importContent(parsed);
      if (result.ok) {
        setFeedback({
          tone: 'success',
          message: `Imported “${file.name}” into your local draft. Review the sections, then export to publish when ready.`,
        });
      } else {
        setFeedback({ tone: 'warn', message: result.error ?? 'That file could not be imported.' });
      }
    } catch {
      setFeedback({ tone: 'warn', message: 'The file could not be read.' });
    } finally {
      setBusy(false);
      if (importRef.current) importRef.current.value = '';
    }
  };

  const handleResetDraft = async () => {
    const label = hasDraft ? 'Discard your local draft and return to the last published content?' : 'Clear local draft storage?';
    if (!window.confirm(label)) return;
    await resetDraft();
    setFeedback({
      tone: 'info',
      message: 'Local draft cleared. The site now shows the published content (or built-in defaults).',
    });
  };

  const handleResetDefaults = () => {
    if (
      !window.confirm(
        'Replace every section with the original Iroko Woodworks defaults? This overwrites the current local draft (nothing is published until you export).',
      )
    )
      return;
    resetToDefaults();
    setFeedback({
      tone: 'info',
      message: 'Local draft reset to factory defaults. Export and commit when you want to publish them.',
    });
  };

  return (
    <div className="space-y-5">
      <AdminPanel
        title="Publish & backup"
        description="Your edits live in this browser as a draft. Exporting content.json and committing it to the site publishes those changes for every visitor."
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
            <h3 className="font-display text-[1.2rem] text-ink">Current state</h3>
            <dl className="mt-3 space-y-2 text-[0.84rem]">
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Live source</dt>
                <dd className="font-semibold text-ink">{sourceLabels[source]}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Local draft</dt>
                <dd className="font-semibold text-ink">{hasDraft ? 'Present' : 'None'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Draft storage</dt>
                <dd className="font-semibold text-ink">{storageLabels[storageKind]}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Save status</dt>
                <dd className="font-semibold text-ink">
                  {saveStatus === 'saving'
                    ? 'Saving…'
                    : saveStatus === 'saved'
                      ? 'Saved'
                      : saveStatus === 'error'
                        ? 'Save failed'
                        : 'No pending changes'}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Content size</dt>
                <dd className="font-semibold text-ink">{formatBytes(size)}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-ink/55">Media in use</dt>
                <dd className="font-semibold text-ink">
                  {usedMedia} of {mediaCount}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
            <h3 className="font-display text-[1.2rem] text-ink">Export & import</h3>
            <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink/60">
              The export contains every section and uploaded image. Keep it as a backup or move content between
              browsers.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <SmallButton tone="primary" onClick={handleExport} testId="export-content">
                <Download size={14} /> Download content.json
              </SmallButton>
              <SmallButton onClick={() => void handleCopy()}>
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy JSON'}
              </SmallButton>
              <input
                ref={importRef}
                type="file"
                accept="application/json,.json"
                className="sr-only"
                tabIndex={-1}
                aria-label="Import content JSON file"
                data-testid="import-file-input"
                onChange={(event) => void handleImportFile(event.target.files?.[0])}
              />
              <SmallButton onClick={() => importRef.current?.click()} testId="import-content">
                <Upload size={14} /> {busy ? 'Importing…' : 'Import JSON'}
              </SmallButton>
            </div>
            <p className="mt-3 text-[0.76rem] leading-relaxed text-ink/50">
              Importing replaces your local draft (not the published site). Missing or empty sections fall back to the
              built-in defaults.
            </p>
          </div>
        </div>

        {feedback && (
          <div className="mt-4" role="status">
            <AdminNotice tone={feedback.tone}>{feedback.message}</AdminNotice>
          </div>
        )}
      </AdminPanel>

      <AdminPanel title="How to publish changes">
        <ol className="space-y-3 text-[0.86rem] leading-relaxed text-ink/75">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-clay/12 font-mono text-[0.72rem] font-semibold text-clay">
              1
            </span>
            <span>
              Make your edits in the admin tabs. They save to this browser immediately; check for{' '}
              <span className="font-semibold text-ink">Draft saved</span> in the header.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-clay/12 font-mono text-[0.72rem] font-semibold text-clay">
              2
            </span>
            <span>
              Press <span className="font-semibold text-ink">Download content.json</span> above. Rename it to{' '}
              <code className="rounded bg-ink/6 px-1.5 py-0.5 font-mono text-[0.78rem]">content.json</code> (your browser
              may already do so) and place it in the project’s{' '}
              <code className="rounded bg-ink/6 px-1.5 py-0.5 font-mono text-[0.78rem]">public/</code> folder, replacing any
              existing copy.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-clay/12 font-mono text-[0.72rem] font-semibold text-clay">
              3
            </span>
            <span>
              In PowerShell at the project folder, rebuild and push:
              <pre className="mt-2 overflow-x-auto rounded-xl bg-ink px-4 py-3 font-mono text-[0.76rem] leading-relaxed text-cream">
{`npm run build
git add public/content.json docs
git commit -m "Publish site content"
git push origin main`}
              </pre>
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-clay/12 font-mono text-[0.72rem] font-semibold text-clay">
              4
            </span>
            <span>
              GitHub Pages deploys in a minute or two. Every visitor then loads the published{' '}
              <code className="rounded bg-ink/6 px-1.5 py-0.5 font-mono text-[0.78rem]">content.json</code> as the new
              baseline. This browser still prefers its local draft — use{' '}
              <span className="font-semibold text-ink">Discard local draft</span> to see exactly what the public sees.
            </span>
          </li>
        </ol>
        <div className="mt-5">
          <AdminNotice tone="warn">
            <span className="inline-flex items-start gap-2">
              <AlertTriangle size={16} className="mt-0.5 flex-none" aria-hidden="true" />
              <span>
                This is a static site: the passcode gate keeps the editor out of the public navigation, but it is not
                server-side security. Anyone who knows the URL and passcode can edit their own local copy, and anyone
                reading the site bundle can find the default passcode. Keep real secrets out of site content, and set{' '}
                <code className="rounded bg-ink/8 px-1.5 py-0.5 font-mono text-[0.76rem]">VITE_ADMIN_PASSCODE</code> at
                build time to change it.
              </span>
            </span>
          </AdminNotice>
        </div>
      </AdminPanel>

      <AdminPanel title="Reset options" description="Resets only affect this browser’s local draft until you export.">
        <div className="flex flex-wrap gap-3">
          <SmallButton onClick={() => void handleResetDraft()} testId="reset-draft">
            <RotateCcw size={14} /> Discard local draft
            {hasDraft && published !== content ? ' (use published version)' : ''}
          </SmallButton>
          <SmallButton tone="danger" onClick={handleResetDefaults} testId="reset-defaults">
            <RotateCcw size={14} /> Reset draft to factory defaults
          </SmallButton>
        </div>
      </AdminPanel>
    </div>
  );
}
