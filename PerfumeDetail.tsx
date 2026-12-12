import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles, Droplets, Wind, Shield, Check } from 'lucide-react';
import type { Perfume } from '@/lib/perfumes';
import { GoldButton, OutlineButton, Reveal } from '@/components/ui';
import { RoselSeal } from '@/components/RoselSeal';

export function PerfumeDetail({
  perfume,
  onBack,
  onCreate,
  onOrder,
}: {
  perfume: Perfume;
  onBack: () => void;
  onCreate: () => void;
  onOrder: () => void;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 18 });
  }

  return (
    <div className="min-h-screen bg-noir pb-24">
      <div className="mx-auto max-w-6xl px-6 pt-28">
        <button
          onClick={onBack}
          className="group flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-cream/50 transition-colors hover:text-gold-300"
        >
          <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform group-hover:-translate-x-1" />
          Back to Collection
        </button>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 py-14 lg:grid-cols-2">
        {/* 3D bottle presentation */}
        <div className="perspective-1200 relative">
          <div
            className="preserve-3d relative mx-auto aspect-[3/4] max-w-md transition-transform duration-200 ease-out"
            style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
            onMouseMove={handleMove}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          >
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full bg-gold-500/15 blur-[80px]" />
            <div className="absolute -right-6 top-10 h-full w-full border border-gold-600/25" />
            <img
              src={perfume.image}
              alt={perfume.name}
              className="animate-bottle-reveal relative h-full w-full object-cover shadow-[0_50px_100px_rgba(0,0,0,0.7)]"
              style={{ animationDelay: '0.15s' }}
            />
            <RoselSeal />
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute inset-y-0 w-1/4 animate-gold-sweep bg-gradient-to-r from-transparent via-cream/10 to-transparent" />
            </div>
          </div>
        </div>

        {/* details */}
        <div>
          <p className="animate-fade-up text-[11px] uppercase tracking-widest2 text-gold-400">
            {perfume.category} · {perfume.concentration}
          </p>
          <h1 className="mt-4 animate-fade-up font-display text-5xl font-light leading-tight text-cream [animation-delay:0.1s] sm:text-6xl">
            {perfume.name}
          </h1>
          <p className="mt-3 animate-fade-up text-sm uppercase tracking-wide2 text-cream/45 [animation-delay:0.2s]">
            {perfume.tagline}
          </p>
          <div className="mt-6 h-px w-24 animate-scale-line bg-gold-600/60" />
          <p className="mt-7 animate-fade-up text-sm leading-loose text-cream/70 [animation-delay:0.3s]">
            {perfume.description}
          </p>

          <Reveal delay={200}>
            <div className="mt-9 space-y-5 border border-noir-line bg-noir-soft/60 p-7">
              <NotesRow icon={<Wind size={15} strokeWidth={1.5} />} label="Top Notes" notes={perfume.notes.top} />
              <div className="hairline" />
              <NotesRow icon={<Droplets size={15} strokeWidth={1.5} />} label="Heart Notes" notes={perfume.notes.heart} />
              <div className="hairline" />
              <NotesRow icon={<Shield size={15} strokeWidth={1.5} />} label="Base Notes" notes={perfume.notes.base} />
            </div>
          </Reveal>

          <div className="mt-9 flex items-center gap-6 animate-fade-up [animation-delay:0.4s]">
            <p className="font-display text-4xl text-gold-300">${perfume.price}</p>
            <p className="text-[9px] uppercase tracking-wide2 text-cream/35">
              Demonstration price only — not for sale
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <GoldButton onClick={onCreate} className="flex-1">
              <Sparkles size={14} strokeWidth={1.5} /> Create Your Experience
            </GoldButton>
            <OutlineButton onClick={onOrder} className="flex-1">
              Order Now
            </OutlineButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function NotesRow({
  icon,
  label,
  notes,
}: {
  icon: React.ReactNode;
  label: string;
  notes: string[];
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 text-gold-400">{icon}</span>
      <div>
        <p className="text-[10px] uppercase tracking-widest2 text-cream/45">{label}</p>
        <p className="mt-1.5 font-display text-lg leading-snug text-cream/90">
          {notes.join(' · ')}
        </p>
      </div>
    </div>
  );
}

export function CreateExperienceAnimation({
  perfume,
  onDone,
}: {
  perfume: Perfume;
  onDone: () => void;
}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 900),
      setTimeout(() => setPhase(2), 2200),
      setTimeout(() => setPhase(3), 3600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase === 3) {
      const t = setTimeout(onDone, 3400);
      return () => clearTimeout(t);
    }
  }, [phase, onDone]);

  return (
    <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-hidden bg-noir">
      {/* ambient lighting */}
      <div
        className={`absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px] transition-all duration-1000 ${
          phase >= 1 ? 'scale-125 opacity-100' : 'scale-75 opacity-40'
        }`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0B0A08_85%)]" />

      {/* bottle moving into presentation */}
      <div className="relative z-10 flex flex-col items-center">
        <img
          src={perfume.image}
          alt={perfume.name}
          className={`aspect-[3/4] w-40 border border-gold-600/30 object-cover shadow-[0_0_80px_rgba(201,164,92,0.3)] transition-all duration-[1.6s] ease-out sm:w-52 ${
            phase >= 2
              ? 'scale-110 rotate-0 opacity-100'
              : phase >= 1
                ? 'scale-90 -rotate-6 opacity-90'
                : 'w-24 scale-75 -rotate-12 opacity-0'
          }`}
        />
        <div
          className={`mt-8 h-px transition-all duration-1000 ${
            phase >= 2 ? 'w-48 bg-gold-500/70' : 'w-0 bg-transparent'
          }`}
        />
        <h2
          className={`mt-8 text-center font-display text-3xl font-light text-cream transition-all duration-1000 sm:text-4xl ${
            phase >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          {perfume.name}
        </h2>
        <p
          className={`mt-3 text-[10px] uppercase tracking-widest2 text-gold-300 transition-all duration-1000 [transition-delay:0.3s] ${
            phase >= 2 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          Your experience is being composed
        </p>
      </div>

      {/* confirmation */}
      {phase >= 3 && (
        <div className="absolute inset-x-0 bottom-16 z-20 flex flex-col items-center px-6 text-center animate-fade-up">
          <div className="flex items-center gap-3 border border-gold-500/40 bg-noir-soft/90 px-7 py-5 backdrop-blur-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 text-gold-300">
              <Check size={15} strokeWidth={2} />
            </span>
            <div className="text-left">
              <p className="font-display text-xl text-cream">Experience Created</p>
              <p className="mt-0.5 text-[11px] text-cream/55">
                {perfume.name} has joined your personal ROSEL journey.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* glowing particles */}
      {Array.from({ length: 22 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-[-12px] rounded-full bg-gold-300/80 blur-[1px]"
          style={{
            left: `${(i * 4.6 + 3) % 100}%`,
            width: i % 4 === 0 ? '4px' : '2px',
            height: i % 4 === 0 ? '4px' : '2px',
            animation: `particle-rise ${5 + (i % 6)}s linear ${i * 0.28}s infinite`,
          }}
        />
      ))}

      {/* progress line */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-gold-500/70 transition-all ease-linear" style={{ width: `${(phase + 1) * 25}%` }} />
    </div>
  );
}
