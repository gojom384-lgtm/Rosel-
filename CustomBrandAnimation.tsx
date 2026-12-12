import { useEffect, useState } from 'react';

/**
 * CustomBrandAnimation — slot for the owner's own brand animation.
 *
 * Drop your video into `public/brand/` as `intro.mp4` (or `intro.webm`).
 * It plays full-screen once, then the site continues to the welcome
 * screen. If no video is present, an elegant built-in ROSEL brand
 * animation plays instead.
 */

const CANDIDATES = ['/brand/intro.mp4', '/brand/intro.webm'];

export function CustomBrandAnimation({ onDone }: { onDone: () => void }) {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      for (const src of CANDIDATES) {
        try {
          const res = await fetch(src, { method: 'HEAD' });
          if (res.ok && (res.headers.get('content-type') ?? '').startsWith('video')) {
            if (alive) setVideoSrc(src);
            break;
          }
        } catch {
          /* keep checking */
        }
      }
      if (alive) setChecked(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  if (!checked) return <div className="fixed inset-0 z-[200] bg-noir" />;

  if (videoSrc) return <VideoIntro src={videoSrc} onDone={onDone} />;
  return <BuiltinAnimation onDone={onDone} />;
}

function VideoIntro({ src, onDone }: { src: string; onDone: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[200] flex cursor-pointer items-center justify-center bg-noir"
      onClick={onDone}
    >
      <video
        src={src}
        autoPlay
        playsInline
        onEnded={onDone}
        onError={onDone}
        className="h-full w-full object-cover"
      />
      <p className="absolute bottom-10 animate-fade-in text-[9px] uppercase tracking-widest2 text-cream/40">
        Click to skip
      </p>
    </div>
  );
}

function BuiltinAnimation({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 5600);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[200] flex cursor-pointer flex-col items-center justify-center bg-noir"
      onClick={onDone}
    >
      <div className="relative flex flex-col items-center">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 animate-glow-pulse rounded-full bg-gold-500/10 blur-[90px]" />
        <h1 className="animate-letter-space-in font-accent text-5xl text-gold-300 sm:text-7xl">
          ROSEL
        </h1>
        <div className="mt-6 h-px w-0 animate-scale-line bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <p className="mt-6 animate-fade-in-slow text-[10px] uppercase tracking-widest2 text-cream/50 [animation-delay:1.6s]">
          The Art of Fragrance
        </p>
      </div>

      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-[-10px] h-1 w-1 rounded-full bg-gold-400/70 blur-[1px]"
          style={{
            left: `${(i * 7.3 + 4) % 100}%`,
            animation: `particle-rise ${7 + (i % 5) * 1.6}s linear ${i * 0.55}s infinite`,
          }}
        />
      ))}

      <p className="absolute bottom-10 animate-fade-in text-[9px] uppercase tracking-widest2 text-cream/25 [animation-delay:2.5s]">
        Click to enter
      </p>
    </div>
  );
}
