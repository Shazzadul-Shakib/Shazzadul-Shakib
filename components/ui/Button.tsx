import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

// Written out in full: Tailwind drops classes it cannot find as literal strings.
const variants: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
  danger: 'btn-danger',
};
const sizes: Record<Size, string> = { sm: 'btn-sm', md: 'btn-md', lg: 'btn-lg' };

/** Shared with links, so an anchor styled as a button never nests a <button>. */
export function buttonStyles(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn('btn', variants[variant], sizes[size], className);
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

export default function Button({
  variant,
  size,
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={buttonStyles(variant, size, className)}
      {...props}
    >
      {loading && (
        <span className='h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent' />
      )}
      {children}
    </button>
  );
}
