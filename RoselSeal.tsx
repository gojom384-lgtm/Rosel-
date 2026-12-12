/**
 * RoselSeal — the ROSEL house seal applied over every bottle photograph,
 * marking each flacon in the boutique as an original of the house.
 * Showcase branding only; no real product is sold.
 */
export function RoselSeal({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const dims =
    size === 'sm'
      ? { pad: 'p-2.5', text: 'text-[7px]', sub: 'text-[5px]', ring: 'w-9 h-9' }
      : { pad: 'p-3.5', text: 'text-[10px]', sub: 'text-[6px]', ring: 'w-14 h-14' };

  return (
    <div
      className={`pointer-events-none absolute right-3 top-3 z-10 ${dims.pad}`}
      title="ROSEL — an original of the house"
    >
      <div
        className={`flex ${dims.ring} rotate-12 flex-col items-center justify-center rounded-full border border-gold-400/70 bg-noir/75 shadow-[0_0_18px_rgba(201,164,92,0.35)] backdrop-blur-sm`}
      >
        <span className={`${dims.text} font-accent leading-none tracking-[0.2em] text-gold-300`}>
          ROSEL
        </span>
        <span className={`${dims.sub} mt-0.5 uppercase leading-none tracking-[0.15em] text-gold-400/80`}>
          Paris
        </span>
      </div>
    </div>
  );
}
