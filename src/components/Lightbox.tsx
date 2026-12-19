import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useBodyLock } from '../context/StoreContext';
import { asset, cn } from '../lib/utils';

export type LightboxImage = { src: string; alt: string; caption?: string };

export function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useBodyLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndexChange((index! + 1) % images.length);
      if (event.key === 'ArrowLeft') onIndexChange((index! - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [open, index, images.length, onClose, onIndexChange]);

  if (index === null) return null;
  const current = images[index];
  if (!current) return null;

  return (
    <div
      className="animate-fade fixed inset-0 z-[85] flex flex-col bg-ink/96 text-cream"
      role="dialog"
      aria-modal="true"
      aria-label={`Image viewer: ${current.alt}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex flex-none items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="font-mono text-[0.72rem] tracking-[0.18em] text-cream/60 uppercase">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:bg-cream/10"
        >
          <X size={20} />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-2 sm:px-16"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
          aria-label="Previous image"
          className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-ink/50 text-cream backdrop-blur transition hover:bg-cream hover:text-ink sm:left-5"
        >
          <ChevronLeft size={20} />
        </button>

        <figure className="flex h-full max-h-full w-full flex-col items-center justify-center">
          <img
            key={current.src + index}
            src={asset(current.src)}
            alt={current.alt}
            className="animate-fade max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
          />
          {(current.caption || current.alt) && (
            <figcaption className="mt-4 max-w-2xl text-center text-[0.86rem] leading-relaxed text-cream/70">
              {current.caption ?? current.alt}
            </figcaption>
          )}
        </figure>

        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % images.length)}
          aria-label="Next image"
          className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 bg-ink/50 text-cream backdrop-blur transition hover:bg-cream hover:text-ink sm:right-5"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="no-scrollbar flex flex-none items-center justify-center gap-2.5 overflow-x-auto px-4 pt-2 pb-5">
        {images.map((image, i) => (
          <button
            key={image.src + i}
            type="button"
            onClick={() => onIndexChange(i)}
            aria-label={`View image ${i + 1}: ${image.alt}`}
            aria-current={i === index}
            className={cn(
              'h-14 w-20 flex-none overflow-hidden rounded-lg border-2 transition-all',
              i === index
                ? 'border-brass-light opacity-100'
                : 'border-transparent opacity-45 hover:opacity-80',
            )}
          >
            <img src={asset(image.src)} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
