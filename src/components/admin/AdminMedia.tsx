import { useRef, useState } from 'react';
import { Check, Copy, ImagePlus, Trash2, Upload } from 'lucide-react';
import { useContent, type StorageKind } from '../../context/ContentContext';
import { contentSizeBytes, countMediaUsage } from '../../lib/content';
import { ACCEPTED_IMAGE_TYPES, MAX_UPLOAD_BYTES, formatBytes, processImageFile } from '../../lib/media';
import { asset, copyText } from '../../lib/utils';
import { AdminField, AdminNotice, AdminPanel, SmallButton, inputClass } from './AdminKit';

const storageLabels: Record<StorageKind, string> = {
  indexeddb: 'IndexedDB (durable in this browser)',
  localstorage: 'localStorage fallback',
  none: 'Nothing saved yet',
};

export function AdminMedia() {
  const { content, updateContent, storageKind, hasDraft, saveStatus } = useContent();
  const { media } = content;
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList);
    setBusy(true);
    setErrors([]);
    const nextErrors: string[] = [];
    for (let i = 0; i < files.length; i += 1) {
      const file = files[i];
      setProgress(`Processing ${i + 1} of ${files.length}: ${file.name}`);
      try {
        const item = await processImageFile(file);
        updateContent((current) => ({ ...current, media: [item, ...current.media] }));
      } catch (cause) {
        nextErrors.push(`${file.name}: ${cause instanceof Error ? cause.message : 'could not be processed.'}`);
      }
    }
    setErrors(nextErrors);
    setProgress('');
    setBusy(false);
    if (inputRef.current) inputRef.current.value = '';
  };

  const updateItem = (id: string, patch: Partial<(typeof media)[number]>) => {
    updateContent((current) => ({
      ...current,
      media: current.media.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const removeItem = (id: string, name: string, usage: number) => {
    const warning = usage
      ? `“${name}” is used in ${usage} place${usage === 1 ? '' : 's'} on the site. Deleting it from the library will not change those pages, but they will keep the original copy.`
      : `Delete “${name}” from the media library?`;
    if (!window.confirm(warning)) return;
    updateContent((current) => ({ ...current, media: current.media.filter((item) => item.id !== id) }));
  };

  const copySrc = async (id: string, src: string) => {
    const ok = await copyText(src);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1800);
    }
  };

  const totalBytes = contentSizeBytes(content);
  const mediaBytes = media.reduce((sum, item) => sum + (item.size ?? 0), 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[2rem] leading-tight">Media library</h2>
          <p className="mt-1 text-[0.88rem] text-ink/60">
            {media.length} uploaded image{media.length === 1 ? '' : 's'} · {formatBytes(mediaBytes)} · whole site{' '}
            {formatBytes(totalBytes)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPTED_IMAGE_TYPES.join(',')}
            className="sr-only"
            tabIndex={-1}
            aria-label="Upload images to the media library"
            data-testid="media-file-input"
            onChange={(event) => void handleFiles(event.target.files)}
          />
          <SmallButton
            tone="primary"
            onClick={() => inputRef.current?.click()}
            testId="media-upload-button"
          >
            <Upload size={14} /> {busy ? 'Processing…' : 'Upload images'}
          </SmallButton>
        </div>
      </div>

      <AdminNotice>
        Images are compressed in your browser to WebP (long edge max 1600 px) and stored inside your local draft and in
        the exported <code className="font-mono text-[0.78rem]">content.json</code>. Each upload must be under{' '}
        {formatBytes(MAX_UPLOAD_BYTES)}. You can also paste any existing <code className="font-mono text-[0.78rem]">images/…</code>{' '}
        path or remote URL directly into an image field.
      </AdminNotice>

      {progress && (
        <AdminNotice tone="info">
          <span role="status">{progress}</span>
        </AdminNotice>
      )}

      {errors.length > 0 && (
        <AdminNotice tone="warn">
          <p className="font-semibold">Some files were skipped:</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </AdminNotice>
      )}

      <AdminPanel title="Uploaded images">
        {saveStatus === 'saved' && (
          <p className="mb-3 text-[0.78rem] text-moss">
            Draft saved to {storageLabels[storageKind]}
            {!hasDraft ? ' · no local draft yet' : ''}. Export below when you are ready to publish.
          </p>
        )}
        {media.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/20 bg-cream/50 px-6 py-14 text-center">
            <ImagePlus size={28} className="text-ink/35" aria-hidden="true" />
            <p className="mt-3 font-display text-[1.3rem] text-ink">No uploads yet</p>
            <p className="mt-1 max-w-sm text-[0.84rem] leading-relaxed text-ink/60">
              Upload product shots, project photography, journal covers or hero images. They appear here and in every
              image picker across the admin.
            </p>
            <SmallButton tone="primary" onClick={() => inputRef.current?.click()} testId="media-empty-upload">
              <Upload size={14} /> Choose images
            </SmallButton>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.map((item) => {
              const usage = countMediaUsage(content, item.src);
              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-cream/50"
                  data-testid={`media-item-${item.id}`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-bone">
                    <img src={asset(item.src)} alt={item.alt} className="h-full w-full object-cover" />
                    {usage > 0 && (
                      <span className="absolute top-2 left-2 rounded-full bg-ink/70 px-2.5 py-0.5 font-mono text-[0.6rem] tracking-[0.1em] text-cream uppercase backdrop-blur">
                        Used {usage}×
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-2.5 p-3">
                    <AdminField label="Name">
                      <input
                        className="field h-9 min-h-0 text-[0.82rem]"
                        value={item.name}
                        onChange={(event) => updateItem(item.id, { name: event.target.value })}
                      />
                    </AdminField>
                    <AdminField label="Alt text">
                      <input
                        className={inputClass + ' h-9 min-h-0 text-[0.82rem]'}
                        value={item.alt}
                        onChange={(event) => updateItem(item.id, { alt: event.target.value })}
                        placeholder="Describe the image"
                      />
                    </AdminField>
                    <p className="font-mono text-[0.64rem] tracking-[0.06em] text-ink/50">
                      {item.width && item.height ? `${item.width}×${item.height} px · ` : ''}
                      {item.size ? formatBytes(item.size) : 'Size unknown'}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                      <SmallButton onClick={() => void copySrc(item.id, item.src)} ariaLabel={`Copy URL for ${item.name}`}>
                        {copiedId === item.id ? <Check size={13} /> : <Copy size={13} />}
                        {copiedId === item.id ? 'Copied' : 'Copy data URL'}
                      </SmallButton>
                      <SmallButton
                        tone="danger"
                        ariaLabel={`Delete ${item.name}`}
                        onClick={() => removeItem(item.id, item.name, usage)}
                        testId={`media-delete-${item.id}`}
                      >
                        <Trash2 size={13} /> Delete
                      </SmallButton>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </AdminPanel>
    </div>
  );
}
