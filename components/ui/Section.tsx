import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  as?: 'h1' | 'h2';
  className?: string;
  children: React.ReactNode;
}

/** One rhythm for every block on the public site: a titled rule, then content. */
export default function Section({
  id,
  title,
  subtitle,
  action,
  as: Heading = 'h2',
  className,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn('shell py-16 sm:py-24', className)}>
      <header className='reveal mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-14'>
        <div>
          <span aria-hidden className='mb-4 block h-1 w-12 rounded-full bg-gradient-to-r from-accent to-cyan' />
          <Heading className='text-3xl font-semibold tracking-tight sm:text-5xl'>{title}</Heading>
          {subtitle && <p className='mt-3 max-w-xl text-muted'>{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
