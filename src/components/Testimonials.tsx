import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { cn } from '../lib/utils';

export function Testimonials() {
  const { content } = useContent();
  const testimonials = content.testimonials;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;
  const safeIndex = total > 0 ? Math.min(index, total - 1) : 0;
  const current = testimonials[safeIndex];

  useEffect(() => {
    if (paused || total === 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % total), 7000);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  if (!current) return null;

  return (
    <div
      className="on-dark relative overflow-hidden rounded-[2rem] bg-ink text-cream"
      role="region"
      aria-roledescription="carousel"
      aria-label="Client words"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div aria-hidden="true" className="ring-wood pointer-events-none absolute -right-28 -bottom-32 h-[420px] w-[420px] rounded-full opacity-60" />
      <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end lg:p-16">
        <div>
          <Quote size={34} className="text-brass" strokeWidth={1.4} aria-hidden="true" />
          <div aria-live="polite" aria-atomic="true" className="min-h-[12rem] sm:min-h-[10rem]">
            <blockquote key={safeIndex} className="animate-rise mt-5 max-w-3xl">
              <p className="font-display text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.22] font-light tracking-[-0.015em] text-cream">
                “{current.quote}”
              </p>
              <footer className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="font-semibold text-cream">{current.author}</span>
                <span className="h-1 w-1 rounded-full bg-brass" aria-hidden="true" />
                <span className="text-sm text-cream/60">
                  {current.role} · {current.location}
                </span>
                <span className="w-full font-mono text-[0.66rem] tracking-[0.16em] text-brass-light uppercase sm:w-auto">
                  {current.piece}
                </span>
              </footer>
            </blockquote>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:border-cream hover:bg-cream hover:text-ink"
          >
            <ChevronLeft size={19} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition hover:border-cream hover:bg-cream hover:text-ink"
          >
            <ChevronRight size={19} />
          </button>
        </div>
      </div>

      <div className="relative flex items-center gap-2 px-7 pb-7 sm:px-12 lg:px-16">
        {testimonials.map((item, i) => (
          <button
            key={item.author}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show testimonial ${i + 1} of ${total}: ${item.author}`}
            aria-current={i === safeIndex}
            className={cn(
              'h-1 rounded-full transition-all duration-500',
              i === safeIndex ? 'w-9 bg-brass-light' : 'w-4 bg-cream/20 hover:bg-cream/40',
            )}
          />
        ))}
        <span className="ml-auto font-mono text-[0.68rem] tracking-[0.16em] text-cream/40">
          {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
