import { cn } from '@/lib/utils';

export default function StatusPill({ active, children }: { active: boolean; children: React.ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
        active ? 'border-cyan/40 bg-cyan/10 text-cyan' : 'border-line-strong text-muted',
      )}
    >
      <span className='h-1.5 w-1.5 rounded-full bg-current' />
      {children}
    </span>
  );
}
