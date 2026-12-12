import type { Perfume } from '@/lib/perfumes';
import { RoselSeal } from '@/components/RoselSeal';

export function PerfumeCard({
  perfume,
  index,
  onView,
}: {
  perfume: Perfume;
  index: number;
  onView: (p: Perfume) => void;
}) {
  return (
    <article
      className="card-lux animate-fade-up"
      style={{ animationDelay: `${index * 90}ms` }}
    >
      <div
        className="relative aspect-[3/4] cursor-pointer overflow-hidden"
        onClick={() => onView(perfume)}
      >
        <img
          src={perfume.image}
          alt={perfume.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
        />
        <RoselSeal size="sm" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir-card via-transparent to-transparent opacity-70" />
        <div className="absolute inset-0 border border-cream/5 transition-colors duration-700 group-hover:border-gold-500/30" />
        <span className="absolute left-4 top-4 border border-gold-500/40 bg-noir/60 px-3 py-1 text-[9px] uppercase tracking-widest2 text-gold-300 backdrop-blur-sm">
          {perfume.category}
        </span>
        <div className="absolute inset-x-0 bottom-0 translate-y-4 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 border-b border-gold-500/60 pb-1 text-[10px] uppercase tracking-widest2 text-gold-200">
            View Details
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl font-medium text-cream transition-colors duration-500 group-hover:text-gold-200">
              {perfume.name}
            </h3>
            <p className="mt-1 text-[11px] uppercase tracking-wide2 text-cream/40">
              {perfume.tagline}
            </p>
          </div>
          <p className="font-display text-xl text-gold-400">${perfume.price}</p>
        </div>
        <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-cream/55">
          {perfume.description}
        </p>
        <button
          onClick={() => onView(perfume)}
          className="mt-5 w-full border border-gold-600/40 py-3 text-[10px] uppercase tracking-widest2 text-gold-300 transition-all duration-500 hover:bg-gold-500 hover:text-noir"
        >
          View Details
        </button>
      </div>
    </article>
  );
}
