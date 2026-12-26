'use client';
import toast from 'react-hot-toast';
import { HiOutlineClipboard } from 'react-icons/hi2';
import Button from './Button';

export default function CopyButton({ value, label }: { value: string; label: string }) {
  return (
    <Button
      variant='secondary'
      size='sm'
      onClick={() =>
        navigator.clipboard.writeText(value).then(
          () => toast.success('Copied'),
          () => toast.error('Could not copy'),
        )
      }
    >
      <HiOutlineClipboard aria-hidden /> {label}
    </Button>
  );
}
