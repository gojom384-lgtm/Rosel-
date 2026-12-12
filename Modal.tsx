import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}

export function Modal({ open, onClose, children, maxWidth = 'max-w-md' }: ModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-noir/85 backdrop-blur-md animate-modal-backdrop"
        onClick={onClose}
      />
      <div
        className={`relative w-full ${maxWidth} border border-gold-600/30 bg-noir-soft p-8 shadow-[0_40px_120px_rgba(0,0,0,0.8)] animate-modal-in`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 p-1.5 text-cream/50 transition-colors duration-300 hover:text-gold-400"
        >
          <X size={18} strokeWidth={1.5} />
        </button>
        {children}
      </div>
    </div>
  );
}
