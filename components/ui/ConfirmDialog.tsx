'use client';
import Button from './Button';
import Dialog from './Dialog';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  children: React.ReactNode;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmDialog({
  open,
  title,
  children,
  loading,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const close = () => !loading && onClose();

  return (
    <Dialog open={open} onClose={close} title={title}>
      <p className='text-sm leading-relaxed text-muted'>{children}</p>
      <div className='mt-6 flex justify-end gap-3'>
        <Button variant='ghost' onClick={close} disabled={loading}>
          Cancel
        </Button>
        <Button variant='danger' loading={loading} onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </Dialog>
  );
}
