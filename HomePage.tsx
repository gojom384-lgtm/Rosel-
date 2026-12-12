import { useEffect, useState } from 'react';
import { Search, User, X } from 'lucide-react';
import { PERFUMES, CATEGORIES, matchesCategory, type Perfume } from '@/lib/perfumes';
import { PerfumeCard } from '@/components/PerfumeCard';
import { Reveal, GoldButton, OutlineButton } from '@/components/ui';
import { LogoMonogram } from '@/components/Logo';

export function HomePage({
  onViewPerfume,
  onOpenMarket,
}: {
  onViewPerfume: (p: Perfume) => void;
  onOpenMarket: () => void;
}) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const filtered = PERFUMES.filter((p) => {
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      [...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(' ')
        .toLowerCase()
        .includes(q);
    const matchCat = !activeCategory || matchesCategory(p, activeCategory);
    return matchQuery && matchCat;
  });

  const searching = query.trim().length > 0 || activeCategory !== null;

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-noir">
      <Navbar
        onSearch={() => {
          setSearchOpen(true);
          setActiveCategory(null);
        }}
        onProfile={() => setProfileOpen(true)}
        onNavigate={scrollTo}
        onOpenMarket={onOpenMarket}
      />

      {/* HERO */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/8625543/pexels-photo-8625543.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="absolute inset-0 h-full w-full scale-105 object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/80 via-noir/50 to-noir" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full bg-gold-500/[0.08] blur-[110px]" />

        <div className="relative z-10 px-6 text-center">
          <p className="animate-fade-up text-[11px] uppercase tracking-widest2 text-gold-400 [animation-delay:0.2s]">
            Maison de Parfum
          </p>
          <h1 className="mt-6 animate-letter-space-in font-accent text-6xl text-cream text-shadow-lux sm:text-8xl">
            ROSEL
          </h1>
          <div className="mx-auto mt-8 h-px w-48 animate-scale-line bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
          <p className="mx-auto mt-8 max-w-lg animate-fade-up text-sm leading-relaxed text-cream/70 [animation-delay:1s] sm:text-base">
            Discover fragrances composed
            like music — top notes that sparkle, hearts that bloom, and bases that
            remember you.
          </p>
          <div className="mt-10 animate-fade-up [animation-delay:1.4s]">
            <GoldButton onClick={() => scrollTo('perfumes')}>Explore the Collection</GoldButton>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float-slow text-gold-500/60">
          <div className="h-10 w-px bg-gradient-to-b from-gold-500/60 to-transparent" />
        </div>
      </section>

      {/* SEARCH RESULTS / COLLECTION GRID */}
      <section id="perfumes" className="mx-auto max-w-7xl px-6 py-24">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <p className="section-label">{searching ? 'Search' : 'The Collection'}</p>
            <h2 className="mt-4 font-display text-4xl font-light text-cream sm:text-5xl">
              {searching
                ? `${filtered.length} ${filtered.length === 1 ? 'Fragrance' : 'Fragrances'} Found`
                : 'Signature Fragrances'}
            </h2>
            <div className="mt-6 h-px w-24 bg-gold-600/60" />
          </div>
        </Reveal>

        {activeCategory && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setActiveCategory(null)}
              className="flex items-center gap-2 border border-gold-600/40 px-4 py-2 text-[10px] uppercase tracking-widest2 text-gold-300 transition-colors hover:bg-gold-500/10"
            >
              <X size={12} /> Clear: {CATEGORIES.find((c) => c.id === activeCategory)?.name}
            </button>
          </div>
        )}

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p, i) => (
            <PerfumeCard key={p.id} perfume={p} index={i} onView={onViewPerfume} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center">
            <p className="font-display text-2xl text-cream/60">
              No fragrances match your search.
            </p>
            <p className="mt-3 text-xs uppercase tracking-wide2 text-cream/40">
              Try a note, a name, or a fragrance family
            </p>
          </div>
        )}
      </section>

      {/* MARKET BANNER */}
      <section id="market" className="mx-auto max-w-7xl px-6 pb-24">
        <Reveal>
          <button
            onClick={onOpenMarket}
            className="group relative block w-full overflow-hidden border border-gold-600/30"
          >
            <img
              src="https://images.pexels.com/photos/4735908/pexels-photo-4735908.jpeg?auto=compress&cs=tinysrgb&w=1600"
              alt=""
              loading="lazy"
              className="h-64 w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105 sm:h-72"
            />
            <div className="absolute inset-0 bg-noir/70 transition-colors duration-700 group-hover:bg-noir/55" />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-[10px] uppercase tracking-widest2 text-gold-300">The House Boutique</p>
              <h3 className="mt-3 font-accent text-4xl tracking-widest2 text-cream sm:text-5xl">MARKET</h3>
              <p className="mt-3 text-xs text-cream/60">Browse every ROSEL fragrance in one place</p>
              <span className="mt-5 border-b border-gold-500/70 pb-1 text-[10px] uppercase tracking-widest2 text-gold-200 transition-all duration-500 group-hover:tracking-[0.5em]">
                Enter the Market
              </span>
            </div>
          </button>
        </Reveal>
      </section>

      {/* COLLECTIONS */}
      <section id="collections" className="border-y border-noir-line bg-noir-soft/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal>
            <div className="text-center">
              <p className="section-label">Curated Worlds</p>
              <h2 className="mt-4 font-display text-4xl font-light text-cream sm:text-5xl">
                The Collections
              </h2>
              <div className="mx-auto mt-6 h-px w-24 bg-gold-600/60" />
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.id} delay={i * 120}>
                <button
                  onClick={() => {
                    setActiveCategory(c.id);
                    document
                      .getElementById('perfumes')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group relative block aspect-[3/4] w-full overflow-hidden border border-noir-line/60"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                    <h3 className="font-display text-2xl text-cream transition-colors group-hover:text-gold-200">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-xs text-cream/55">{c.description}</p>
                    <span className="mt-4 inline-block border-b border-gold-500/60 pb-1 text-[9px] uppercase tracking-widest2 text-gold-300 opacity-0 transition-all duration-500 group-hover:opacity-100">
                      Discover
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / BRAND STORY */}
      <section id="about" className="relative overflow-hidden py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/21308575/pexels-photo-21308575.jpeg?auto=compress&cs=tinysrgb&w=940"
                alt="ROSEL atelier"
                loading="lazy"
                className="aspect-[4/5] w-full border border-noir-line/60 object-cover"
              />
              <div className="absolute -bottom-5 -right-5 hidden h-full w-full border border-gold-600/30 sm:block" />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="section-label">Our Story</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-cream sm:text-5xl">
              ROSEL — The Art of <span className="gold-text">Fragrance</span>
            </h2>
            <p className="mt-7 text-sm leading-loose text-cream/65">
              Born from a single conviction — that a fragrance is not worn, but
              composed — ROSEL treats every flacon as a canvas. Our atelier blends
              rare naturals with bold modern accords, creating scents that unfold
              like a story told in whispers.
            </p>
            <p className="mt-4 text-sm leading-loose text-cream/65">
              From the first spark of a top note to the final embrace of a base,
              each ROSEL composition is an invitation: to slow down, to feel
              deeply, and to leave a memory in every room you enter.
            </p>
            <div className="mt-9 grid grid-cols-3 gap-6 border-t border-noir-line pt-8">
              {[
                ['30+', 'Rare Essences'],
                ['12', 'Signature Scents'],
                ['100%', 'Composed in-house'],
              ].map(([num, label]) => (
                <div key={label}>
                  <p className="font-display text-3xl text-gold-400">{num}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide2 text-cream/45">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 z-[110] flex items-start justify-center px-4 pt-24">
          <div
            className="absolute inset-0 animate-modal-backdrop bg-noir/90 backdrop-blur-md"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl animate-modal-in">
            <div className="flex items-center gap-4 border border-gold-600/40 bg-noir-soft px-5 py-4">
              <Search size={18} className="shrink-0 text-gold-400" strokeWidth={1.5} />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, fragrance family, or note…"
                className="w-full bg-transparent text-sm text-cream placeholder:text-cream/30 outline-none"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-cream/40 transition-colors hover:text-gold-300"
                aria-label="Close search"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>
            {query.trim() && (
              <div className="mt-3 max-h-80 overflow-y-auto border border-noir-line bg-noir-soft">
                {filtered.slice(0, 6).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setSearchOpen(false);
                      onViewPerfume(p);
                    }}
                    className="flex w-full items-center gap-4 border-b border-noir-line/50 px-5 py-3 text-left transition-colors last:border-0 hover:bg-gold-500/10"
                  >
                    <img src={p.image} alt="" className="h-12 w-10 object-cover" />
                    <div>
                      <p className="font-display text-lg text-cream">{p.name}</p>
                      <p className="text-[10px] uppercase tracking-wide2 text-cream/40">
                        {p.category}
                      </p>
                    </div>
                  </button>
                ))}
                {filtered.length === 0 && (
                  <p className="px-5 py-6 text-center text-xs text-cream/40">
                    No fragrances found for “{query}”.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROFILE / HOUSE PANEL */}
      {profileOpen && (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <div
            className="absolute inset-0 animate-modal-backdrop bg-noir/85 backdrop-blur-sm"
            onClick={() => setProfileOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-sm flex-col border-l border-gold-600/25 bg-noir-soft p-8 animate-fade-in">
            <button
              onClick={() => setProfileOpen(false)}
              className="self-end p-1 text-cream/50 transition-colors hover:text-gold-300"
              aria-label="Close"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            <div className="mt-8 flex flex-1 flex-col items-center justify-center text-center">
              <LogoMonogram size={104} />
              <h3 className="mt-6 font-display text-3xl text-cream">ROSEL</h3>
              <p className="mt-2 text-[10px] uppercase tracking-widest2 text-gold-400">
                The Art of Fragrance
              </p>
              <p className="mt-6 max-w-xs text-xs leading-relaxed text-cream/50">
                An educational showcase of the maison. Explore the collections,
                discover every fragrance, and create your own signature
                experience.
              </p>
              <p className="mt-10 text-[10px] uppercase tracking-wide2 text-cream/40">
                Owned by Mr. Gautam Maheshwari
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function Navbar({
  onSearch,
  onProfile,
  onNavigate,
  onOpenMarket,
}: {
  onSearch: () => void;
  onProfile: () => void;
  onNavigate: (id: string) => void;
  onOpenMarket: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links: Array<[string, () => void]> = [
    ['Home', () => onNavigate('home')],
    ['Perfumes', () => onNavigate('perfumes')],
    ['Market', onOpenMarket],
    ['Collections', () => onNavigate('collections')],
    ['About Us', () => onNavigate('about')],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ${
        scrolled
          ? 'border-b border-gold-600/20 bg-noir/90 py-3 backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <LogoMonogram size={38} />
          <span className="hidden flex-col items-start leading-none sm:flex">
            <span className="font-accent text-xl tracking-[0.35em] text-gold-300">ROSEL</span>
            <span className="mt-0.5 text-[7px] uppercase tracking-[0.5em] text-gold-400/70">Paris</span>
          </span>
        </button>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map(([label, action]) => (
            <button
              key={label}
              onClick={action}
              className="group relative text-[11px] uppercase tracking-wide2 text-cream/70 transition-colors hover:text-gold-300"
            >
              {label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold-500 transition-all duration-500 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <button
            onClick={onSearch}
            aria-label="Search"
            className="text-cream/70 transition-colors hover:text-gold-300"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button
            onClick={onProfile}
            aria-label="Profile"
            className="text-cream/70 transition-colors hover:text-gold-300"
          >
            <User size={18} strokeWidth={1.5} />
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="text-cream/70 transition-colors hover:text-gold-300 md:hidden"
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="mt-3 flex flex-col gap-1 border-t border-gold-600/20 bg-noir/95 px-6 py-4 backdrop-blur-md md:hidden">
          {links.map(([label, action]) => (
            <button
              key={label}
              onClick={() => {
                setMenuOpen(false);
                action();
              }}
              className="py-3 text-left text-[11px] uppercase tracking-wide2 text-cream/70 transition-colors hover:text-gold-300"
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <line x1="3" y1="7" x2="21" y2="7" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17" x2="21" y2="17" />
    </svg>
  );
}

function Footer() {
  return (
    <footer className="border-t border-noir-line bg-noir-soft py-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <LogoMonogram size={72} />
        <p className="mt-4 font-accent text-3xl tracking-widest2 text-gold-300">ROSEL</p>
        <p className="mt-3 text-[10px] uppercase tracking-widest2 text-cream/40">
          The Art of Fragrance
        </p>
        <div className="mx-auto mt-8 h-px w-32 bg-gradient-to-r from-transparent via-gold-600/50 to-transparent" />
        <p className="mt-6 text-[10px] uppercase tracking-wide2 text-cream/40">
          Owned by Mr. Gautam Maheshwari
        </p>
        <p className="mt-2 text-[10px] uppercase tracking-wide2 text-cream/30">
          © {new Date().getFullYear()} ROSEL · Educational demonstration — no real
          orders or purchases
        </p>
      </div>
    </footer>
  );
}
