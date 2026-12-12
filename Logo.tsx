/**
 * Logo — the ROSEL house mark.
 *
 * Monogram: a gold rose flower in fine line work — the emblem of the
 * maison. Wordmark: the ROSEL name alone.
 */
export function LogoMonogram({ size = 64 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-label="ROSEL rose emblem"
      className="drop-shadow-[0_0_14px_rgba(201,164,92,0.3)]"
    >
      <g stroke="#D4AF6A" strokeWidth="1.6" strokeLinecap="round">
        {/* outer petals */}
        <path d="M50 78 C30 78 17 62 23 45 C28 30 43 22 57 26 C73 31 81 48 73 62 C67 73 55 78 44 74" />
        {/* middle petals */}
        <path d="M50 68 C37 68 30 56 35 45 C39 36 49 32 58 36 C67 40 70 51 64 58 C60 62 53 63 49 58" />
        {/* inner spiral — the heart of the rose */}
        <path d="M52 55 C46 56 43 49 47 44 C50 40 57 41 58 46 C59 51 54 54 50 51" />
        {/* leaf left */}
        <path d="M38 74 C30 80 24 80 18 76 C26 74 32 73 38 74" />
        {/* leaf right */}
        <path d="M62 72 C70 79 77 79 83 74 C75 72 68 71 62 72" />
      </g>
      <g stroke="#C9A45C" strokeWidth="0.9" opacity="0.65">
        <path d="M50 78 C48 84 46 88 42 92" />
        <path d="M46 84 C50 86 54 86 57 84" opacity="0.5" />
      </g>
    </svg>
  );
}

export function LogoWordmark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const cls = {
    sm: 'text-xl tracking-[0.3em]',
    md: 'text-2xl tracking-[0.35em]',
    lg: 'text-4xl tracking-[0.4em]',
  }[size];
  return (
    <span className={`inline-flex items-center font-accent ${cls} text-gold-300`}>ROSEL</span>
  );
}
