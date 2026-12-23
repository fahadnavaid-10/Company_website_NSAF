interface NsafLogoProps {
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * NSAF Solutions Celestial Cobalt & Solar Gold Logotype:
 * Cobalt monogram badge + tightly kerned "NSAF" with Solar Gold "2" perched
 * cleanly above A and above F (two A siblings, two F siblings) + "SOLUTIONS".
 */
export default function NsafLogo({ theme = 'dark', className = '' }: NsafLogoProps) {
  const isDark = theme === 'dark';
  const primaryText = isDark ? 'text-white' : 'text-fg';
  const subText = isDark ? 'text-slateb' : 'text-muted';
  const supText = isDark ? 'text-gold' : 'text-cobalt';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="NSAF Solutions"
    >
      {/* Cobalt & Solar Gold Monogram Badge */}
      <span
        aria-hidden="true"
        className="relative w-8 h-8 rounded-lg bg-cobalt border border-gold/60 inline-flex items-center justify-center flex-shrink-0 overflow-hidden shadow-[0_0_16px_rgba(29,78,216,0.55)]"
      >
        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gold/40 blur-[4px]" />
        <span className="relative font-display text-[11px] font-extrabold tracking-wider text-white leading-none">
          NS
        </span>
        <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-gold shadow-[0_0_6px_#FBBF24]" />
      </span>

      {/* Wordmark: NSAF (with 2 above A and 2 above F) + SOLUTIONS */}
      <span aria-hidden="true" className="inline-flex items-baseline gap-2 pt-1.5">
        <span
          className={`font-display text-lg sm:text-xl font-extrabold tracking-[0.1em] leading-none ${primaryText} inline-flex items-baseline`}
        >
          <span>N</span>
          <span>S</span>
          <span className="relative inline-block">
            A
            <span
              className={`font-mono text-[9px] sm:text-[10px] font-bold ${supText} absolute -top-[0.88em] left-1/2 -translate-x-1/2 leading-none`}
            >
              2
            </span>
          </span>
          <span className="relative inline-block">
            F
            <span
              className={`font-mono text-[9px] sm:text-[10px] font-bold ${supText} absolute -top-[0.88em] left-1/2 -translate-x-1/2 leading-none`}
            >
              2
            </span>
          </span>
        </span>

        <span
          className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] ${subText}`}
        >
          Solutions
        </span>
      </span>
    </span>
  );
}
