import React, { useEffect } from 'react';
import { IconClose } from './Icons';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  maxWidthClass = 'max-w-3xl',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title || 'Dialog'}
      onClick={onClose}
    >
      <div
        className={`uika-card uika-fade-in relative max-h-[90dvh] w-full overflow-y-auto ${maxWidthClass}`}
        style={{ backgroundColor: 'var(--uika-card)', borderColor: 'var(--uika-accent)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b px-4 py-3 sm:px-6 sm:py-4"
          style={{ backgroundColor: 'var(--uika-surface)', borderColor: 'var(--uika-border-subtle)' }}
        >
          <h3 className="min-w-0 truncate text-xs font-semibold tracking-wide sm:text-sm" style={{ color: 'var(--uika-accent-strong)' }}>
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center border transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--uika-border)', color: 'var(--uika-text)' }}
          >
            <IconClose size={15} />
          </button>
        </div>
        <div className="p-4 sm:p-6 lg:p-7">{children}</div>
      </div>
    </div>
  );
};
