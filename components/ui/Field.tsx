import { useId } from 'react';
import { cn } from '@/lib/utils';

interface FieldProps {
  label: string;
  error?: string;
  hint?: React.ReactNode;
  className?: string;
  children: (props: {
    id: string;
    className: string;
    'aria-invalid': boolean;
    'aria-describedby'?: string;
  }) => React.ReactNode;
}

/** Label, control, hint and error with the accessibility wiring in one place. */
export default function Field({ label, error, hint, className, children }: FieldProps) {
  const id = useId();
  const noteId = `${id}-note`;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className='text-sm font-medium text-fg'>
        {label}
      </label>
      {children({
        id,
        className: 'field',
        'aria-invalid': Boolean(error),
        'aria-describedby': error || hint ? noteId : undefined,
      })}
      {error ? (
        <p id={noteId} className='text-xs text-danger'>
          {error}
        </p>
      ) : hint ? (
        <p id={noteId} className='text-xs text-muted'>
          {hint}
        </p>
      ) : null}
    </div>
  );
}
