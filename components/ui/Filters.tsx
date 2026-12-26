'use client';
import { HiChevronLeft, HiChevronRight, HiMagnifyingGlass } from 'react-icons/hi2';
import { cn } from '@/lib/utils';

type Option = { value: string; label: string; count?: number };

export function SearchInput({
  value,
  onChange,
  label,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <div className={cn('relative min-w-52 flex-1', className)}>
      <HiMagnifyingGlass aria-hidden className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted' />
      <input
        type='search'
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className='field pl-10'
      />
    </div>
  );
}

/** Toggle chips; the empty value means "no filter". */
export function Chips({
  label,
  options,
  value = '',
  onChange,
}: {
  label: string;
  options: Option[];
  value?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div role='group' aria-label={label} className='flex max-w-full gap-2 overflow-x-auto py-0.5'>
      {options.map((o) => (
        <button key={o.value} type='button' className='chip' aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
          {o.count !== undefined && <span className='text-xs tabular-nums opacity-70'>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Select({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className='field w-auto'>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Pagination({ page, pages, onChange }: { page: number; pages: number; onChange: (p: number) => void }) {
  if (pages < 2) return null;
  return (
    <nav aria-label='Pagination' className='flex items-center justify-end gap-3 text-sm text-muted'>
      <button type='button' className='icon-btn' aria-label='Previous page' disabled={page === 1} onClick={() => onChange(page - 1)}>
        <HiChevronLeft />
      </button>
      Page {page} of {pages}
      <button type='button' className='icon-btn' aria-label='Next page' disabled={page === pages} onClick={() => onChange(page + 1)}>
        <HiChevronRight />
      </button>
    </nav>
  );
}
