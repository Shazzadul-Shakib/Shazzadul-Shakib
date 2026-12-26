'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { HiTrash } from 'react-icons/hi2';
import ConfirmDialog from '@/components/ui/ConfirmDialog';

/** Confirm, DELETE the endpoint, refresh the server-rendered list. */
export default function DeleteButton({ endpoint, noun, name }: { endpoint: string; noun: string; name: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const remove = async () => {
    setLoading(true);
    try {
      const res = await fetch(endpoint, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success(`${noun} deleted`);
      setOpen(false);
      router.refresh();
    } catch {
      toast.error(`Failed to delete ${noun.toLowerCase()}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button type='button' onClick={() => setOpen(true)} className='icon-btn hover:text-danger' aria-label={`Delete ${name}`} title='Delete'>
        <HiTrash size={16} />
      </button>
      <ConfirmDialog open={open} title={`Delete ${noun.toLowerCase()}`} loading={loading} onConfirm={remove} onClose={() => setOpen(false)}>
        Delete <span className='font-medium text-fg'>{name}</span>? This cannot be undone.
      </ConfirmDialog>
    </>
  );
}
