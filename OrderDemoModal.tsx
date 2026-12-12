import { Sparkles } from 'lucide-react';
import { Modal } from '@/components/Modal';
import { GoldButton } from '@/components/ui';

export function OrderDemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
          <div className="absolute inset-0 animate-glow-pulse rounded-full bg-gold-500/20 blur-xl" />
          <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/10 text-gold-300">
            <Sparkles size={22} strokeWidth={1.5} />
          </span>
        </div>

        <p className="mt-6 text-[10px] uppercase tracking-widest2 text-gold-400">
          ROSEL
        </p>
        <h2 className="mt-3 font-display text-3xl font-light leading-snug text-cream">
          Thank you for choosing ROSEL
        </h2>
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold-500/70 to-transparent" />
        <p className="mt-5 text-sm leading-relaxed text-cream/65">
          This is an educational demonstration website. Online ordering and
          purchasing are currently unavailable. Enjoy exploring the world of
          ROSEL.
        </p>
        <GoldButton onClick={onClose} className="mt-8 w-full">
          Continue Exploring
        </GoldButton>
      </div>
    </Modal>
  );
}
