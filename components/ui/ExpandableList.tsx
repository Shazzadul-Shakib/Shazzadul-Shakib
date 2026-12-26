'use client';
import { useState } from 'react';
import { cn } from '@/lib/utils';

/** A bullet list whose "Show more / Show less" control always sits after the last visible item. */
export default function ExpandableList({ items, visible = 3 }: { items: string[]; visible?: number }) {
  const [open, setOpen] = useState(false);
  const extra = items.length - visible;

  return (
    <div>
      <ul className='list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-cyan'>
        {items.map((item, i) => (
          // Collapsed items stay in the page so they remain searchable by crawlers.
          <li key={item} className={cn(!open && i >= visible && 'hidden')}>
            {item}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button type='button' onClick={() => setOpen(!open)} aria-expanded={open} className='link mt-3'>
          {open ? 'Show less' : `Show ${extra} more`}
        </button>
      )}
    </div>
  );
}
