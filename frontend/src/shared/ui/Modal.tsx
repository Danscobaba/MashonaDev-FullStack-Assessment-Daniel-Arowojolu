import { type ReactNode, useEffect, useId } from 'react';
import { X } from 'lucide-react';

type ModalProps = {
  children: ReactNode;
  className?: string;
  onClose: () => void;
  open: boolean;
  title: string;
};

export const Modal = ({
  children,
  className = '',
  onClose,
  open,
  title,
}: ModalProps) => {
  const titleId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <button
        aria-label="Close dialog"
        className="absolute inset-0 bg-ink-950/45 backdrop-blur-[2px]"
        onClick={onClose}
        type="button"
      />

      <div
        aria-labelledby={titleId}
        aria-modal="true"
        className={`relative z-10 w-full max-w-3xl rounded-[20px] bg-white shadow-float ${className}`}
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-surface-200 px-5 py-4 sm:px-6">
          <h2 className="text-[18px] font-semibold tracking-[-0.03em] text-ink-700" id={titleId}>
            {title}
          </h2>

          <button
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink-300 transition hover:bg-surface-50 hover:text-ink-500"
            onClick={onClose}
            type="button"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-8rem)] overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>
    </div>
  );
};
