'use client';
import { useEffect, useId, useRef } from 'react';
import { cn } from '@/lib/utils';

const sizes = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' };

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  size?: keyof typeof sizes;
  children: React.ReactNode;
}

/** Native <dialog>: focus trapping, Escape and top-layer stacking come free. */
export default function Dialog({ open, onClose, title, size = 'sm', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        'panel m-auto max-h-[90vh] w-[calc(100%-2rem)] overflow-y-auto !bg-panel p-0 text-fg backdrop:bg-black/70',
        sizes[size],
      )}
    >
      {open && (
      <div className='p-6'>
        <h2 id={titleId} className='mb-3 text-lg font-semibold'>
          {title}
        </h2>
        {children}
      </div>
      )}
    </dialog>
  );
}
