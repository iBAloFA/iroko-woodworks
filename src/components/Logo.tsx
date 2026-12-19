import { cn } from '../lib/utils';

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={cn('h-10 w-10 flex-none', className)}
      fill="none"
    >
      <rect x="1" y="1" width="46" height="46" rx="12" fill="currentColor" opacity="0.08" />
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="12"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.2"
      />
      <circle cx="24" cy="24" r="13.5" stroke="#c49a5a" strokeWidth="1.6" />
      <circle cx="24" cy="24" r="9" stroke="#c49a5a" strokeWidth="1" strokeOpacity="0.65" />
      <path
        d="M14 30.5V22.5C14 17.25 18.25 13 23.5 13H24C24 18.25 20.75 22 16.5 22.9"
        stroke="#c49a5a"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 17.5V25.5C34 30.75 29.75 35 24.5 35H24C24 29.75 27.25 26 31.5 25.1"
        stroke="#9c4623"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  inverted = false,
  compact = false,
  className,
}: {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <LogoMark className={inverted ? 'text-cream' : 'text-ink'} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.35rem] tracking-[-0.02em]',
            inverted ? 'text-cream' : 'text-ink',
          )}
          style={{ fontVariationSettings: "'opsz' 144, 'SOFT' 40", fontWeight: 500 }}
        >
          Iroko
        </span>
        {!compact && (
          <span
            className={cn(
              'mt-1 font-mono text-[0.58rem] font-medium uppercase tracking-[0.3em]',
              inverted ? 'text-cream/60' : 'text-ink/55',
            )}
          >
            Woodworks · Lagos
          </span>
        )}
      </span>
    </span>
  );
}
