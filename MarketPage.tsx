import { useMemo, useState } from 'react';
import { Search, X, SlidersHorizontal, ArrowLeft } from 'lucide-react';
import { PERFUMES, matchesCategory, type Perfume } from '@/lib/perfumes';
import { PerfumeCard } from '@/components/PerfumeCard';
import { Reveal } from '@/components/ui';
import { LogoMonogram } from '@/components/Logo';

const FAMILY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'floral', label: 'Floral' },
  { id: 'amber', label: 'Amber' },
  { id: 'woody', label: 'Woody' },
  { id: 'oriental', label: 'Oriental & Leather' },
] as const;

export function MarketPage({
  onViewPerfume,
  onBack,
}: {
  onViewPerfume: (p: Perfume) => void;
  onBack: () => void;
}) {
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState<string>('all');
  const [sort, setSort] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PERFUMES.filter((p) => {
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        [...p.notes.top, ...p.notes.heart, ...p.notes.base]
          .join(' ')
          .toLowerCase()
          .includes(q);
      const matchFamily = family === 'all' || matchesCategory(p, family);
      return matchQuery && matchFamily;
    });
    switch (sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'name':
        return [...list].sort((a, b) => a.name.localeCompare(b.name));
      default:
        return list;
    }
  }, [query, family, sort]);

  return (
    <div className="min-h-screen bg-noir">
      {/* page header */}
      <header className="relative overflow-hidden border-b border-noir-line pt-28 pb-14">
        <img
          src="https://images.pexels.com/photos/8624586/pexels-photo-8624586.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/60 to-noir" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <button
            onClick={onBack}
            className="group absolute left-6 top-0 flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-cream/60 transition-colors hover:text-gold-300"
          >
            <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform group-hover:-translate-x-1" />
            Back to ROSEL
          </button>
          <p className="animate-fade-up text-[11px] uppercase tracking-widest2 text-gold-400">
            The House Boutique
          </p>
          <div className="mt-5 flex justify-center">
            <LogoMonogram size={64} />
          </div>
          <h1 className="mt-5 animate-letter-space-in font-accent text-5xl text-cream sm:text-6xl">
            MARKET
          </h1>
          <p className="mx-auto mt-5 max-w-lg animate-fade-up text-sm leading-relaxed text-cream/60 [animation-delay:0.6s]">
            Every ROSEL composition in one place — {PERFUMES.length} fragrances,
            each an original work of the house. Showcase only; nothing is for sale.
          </p>
        </div>
      </header>

      {/* search + filters */}
      <div className="border-b border-noir-line bg-noir py-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3 border border-noir-line bg-noir-soft px-4 py-2.5 focus-within:border-gold-500/60 lg:w-80">
            <Search size={15} className="shrink-0 text-gold-400" strokeWidth={1.5} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the market…"
              className="w-full bg-transparent text-xs text-cream placeholder:text-cream/30 outline-none"
            />
            {query && (
              <button onClick={() => setQuery('')} aria-label="Clear search" className="text-cream/40 hover:text-gold-300">
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FAMILY_FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFamily(f.id)}
                className={`border px-4 py-2 text-[10px] uppercase tracking-wide2 transition-all duration-300 ${
                  family === f.id
                    ? 'border-gold-500 bg-gold-500/15 text-gold-200'
                    : 'border-noir-line text-cream/50 hover:border-gold-600/50 hover:text-gold-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-cream/50">
            <SlidersHorizontal size={14} strokeWidth={1.5} className="text-gold-400" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="cursor-pointer border border-noir-line bg-noir-soft px-3 py-2 text-[10px] uppercase tracking-wide2 text-cream/70 outline-none transition-colors hover:border-gold-600/50"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price · Low to High</option>
              <option value="price-desc">Price · High to Low</option>
              <option value="name">Name · A to Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* perfume grid — two rows on phones, two columns on tablets */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <p className="mb-8 text-[10px] uppercase tracking-widest2 text-cream/40">
          {results.length} {results.length === 1 ? 'Fragrance' : 'Fragrances'}
        </p>
        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          {results.map((p, i) => (
            <PerfumeCard key={p.id} perfume={p} index={Math.min(i, 12)} onView={onViewPerfume} />
          ))}
        </div>

        {results.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-display text-3xl text-cream/60">Nothing found in the market.</p>
            <p className="mt-3 text-xs uppercase tracking-wide2 text-cream/40">
              Try another name, note, or family
            </p>
            <button
              onClick={() => {
                setQuery('');
                setFamily('all');
              }}
              className="mt-8 border border-gold-600/50 px-6 py-3 text-[10px] uppercase tracking-widest2 text-gold-300 transition-colors hover:bg-gold-500/10"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <footer className="border-t border-noir-line bg-noir-soft py-14">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <LogoMonogram size={56} />
          <p className="mt-3 font-accent text-2xl tracking-widest2 text-gold-300">ROSEL</p>
          <p className="mt-2 text-[10px] uppercase tracking-widest2 text-cream/40">
            The Art of Fragrance
          </p>
          <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-gold-600/50 to-transparent" />
          <p className="mt-6 text-[10px] uppercase tracking-wide2 text-cream/40">
            Owned by Mr. Gautam Maheshwari
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-wide2 text-cream/30">
            Educational demonstration — no real orders or purchases
          </p>
        </div>
      </footer>
    </div>
  );
}
