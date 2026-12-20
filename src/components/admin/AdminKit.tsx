import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ImagePlus, Upload } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { ACCEPTED_IMAGE_TYPES, formatBytes, processImageFile } from '../../lib/media';
import { asset, cn } from '../../lib/utils';

export const inputClass = 'field';

export function AdminField({
  label,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cn('block', className)}>
      <span className="field-label">
        {label}
        {required && <span className="text-clay"> *</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-[0.74rem] leading-relaxed text-ink/55">{hint}</span>}
    </label>
  );
}

export function AdminPanel({
  title,
  description,
  actions,
  children,
  className,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('rounded-[1.5rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-6', className)}>
      {(title || actions) && (
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            {title && <h2 className="font-display text-[1.5rem] leading-tight text-ink">{title}</h2>}
            {description && <p className="mt-1.5 max-w-2xl text-[0.84rem] leading-relaxed text-ink/60">{description}</p>}
          </div>
          {actions && <div className="flex flex-none flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function LinesField({
  label,
  hint,
  value,
  onChange,
  rows = 3,
  placeholder,
  testId,
}: {
  label: string;
  hint?: string;
  value: string[];
  onChange: (next: string[]) => void;
  rows?: number;
  placeholder?: string;
  testId?: string;
}) {
  const [draft, setDraft] = useState(() => value.join('\n'));
  const normalizedValue = value
    .map((item) => item.trim())
    .filter(Boolean)
    .join('\n');
  const normalizedDraft = draft
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');

  useEffect(() => {
    if (normalizedDraft !== normalizedValue) setDraft(value.join('\n'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedValue]);

  return (
    <AdminField label={label} hint={hint ?? 'One item per line.'}>
      <textarea
        className="field resize-y"
        rows={rows}
        value={draft}
        placeholder={placeholder}
        data-testid={testId}
        onChange={(event) => {
          const raw = event.target.value;
          setDraft(raw);
          onChange(
            raw
              .split('\n')
              .map((line) => line.trim())
              .filter(Boolean),
          );
        }}
      />
    </AdminField>
  );
}

export function AdminNotice({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'warn' | 'success';
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        'rounded-2xl border px-4 py-3 text-[0.84rem] leading-relaxed',
        tone === 'warn'
          ? 'border-amber-700/25 bg-amber-50 text-amber-950'
          : tone === 'success'
            ? 'border-moss/30 bg-[#eef3e9] text-ink'
            : 'border-ink/12 bg-bone/60 text-ink/75',
      )}
    >
      {children}
    </div>
  );
}

export function ImageField({
  label,
  hint,
  value,
  onChange,
  alt,
  onAltChange,
  testIdPrefix,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (src: string) => void;
  alt?: string;
  onAltChange?: (alt: string) => void;
  testIdPrefix: string;
}) {
  const { content, updateContent } = useContent();
  const id = useId();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const selectedMediaId = content.media.find((item) => item.src === value)?.id ?? '';

  const acceptItem = (src: string, suggestedAlt: string) => {
    onChange(src);
    if (onAltChange && !alt?.trim()) onAltChange(suggestedAlt);
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const item = await processImageFile(file);
      updateContent((current) => ({ ...current, media: [item, ...current.media] }));
      acceptItem(item.src, item.alt);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The image could not be processed.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="field-label mb-0">{label}</span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={busy}
          className="btn btn-outline btn-sm"
          data-testid={`${testIdPrefix}-upload`}
        >
          <Upload size={14} /> {busy ? 'Processing…' : 'Upload image'}
        </button>
        <input
          ref={fileRef}
          id={`${id}-file`}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(',')}
          className="sr-only"
          tabIndex={-1}
          aria-label={`Upload image for ${label}`}
          data-testid={`${testIdPrefix}-file`}
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex h-28 w-full flex-none items-center justify-center overflow-hidden rounded-2xl border border-ink/12 bg-bone/70 sm:w-36">
          {value ? (
            <img src={asset(value)} alt="" className="h-full w-full object-cover" data-testid={`${testIdPrefix}-preview`} />
          ) : (
            <ImagePlus size={22} className="text-ink/35" aria-hidden="true" />
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <label className="block">
            <span className="sr-only">{label} image URL or path</span>
            <input
              type="text"
              className="field h-10 min-h-0 text-[0.82rem]"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              placeholder="images/… or upload an image"
              data-testid={`${testIdPrefix}-url`}
            />
          </label>
          <label className="block">
            <span className="sr-only">{label} from media library</span>
            <select
              className="field h-10 min-h-0 py-0 text-[0.8rem]"
              value={selectedMediaId}
              aria-label={`${label} from media library`}
              data-testid={`${testIdPrefix}-library`}
              onChange={(event) => {
                const item = content.media.find((media) => media.id === event.target.value);
                if (item) acceptItem(item.src, item.alt);
              }}
            >
              <option value="">Choose from media library…</option>
              {content.media.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                  {item.size ? ` · ${formatBytes(item.size)}` : ''}
                </option>
              ))}
            </select>
          </label>
          {onAltChange && (
            <label className="block">
              <span className="sr-only">{label} alt text</span>
              <input
                type="text"
                className="field h-10 min-h-0 text-[0.82rem]"
                value={alt ?? ''}
                onChange={(event) => onAltChange(event.target.value)}
                placeholder="Alt text — describe the image for screen readers"
                data-testid={`${testIdPrefix}-alt`}
              />
            </label>
          )}
        </div>
      </div>

      {hint && <p className="text-[0.74rem] leading-relaxed text-ink/55">{hint}</p>}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function SmallButton({
  children,
  onClick,
  tone = 'default',
  type = 'button',
  testId,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  tone?: 'default' | 'danger' | 'primary';
  type?: 'button' | 'submit';
  testId?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      data-testid={testId}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1.5 text-[0.76rem] font-semibold transition-colors',
        tone === 'danger'
          ? 'border-red-900/20 text-red-900 hover:bg-red-50'
          : tone === 'primary'
            ? 'border-clay bg-clay text-cream hover:bg-clay-dark'
            : 'border-ink/15 text-ink/75 hover:bg-ink/5 hover:text-ink',
      )}
    >
      {children}
    </button>
  );
}
