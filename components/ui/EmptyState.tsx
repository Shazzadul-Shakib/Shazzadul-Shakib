export default function EmptyState({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className='panel flex flex-col items-center gap-3 px-6 py-16 text-center'>
      <p className='text-lg font-semibold'>{title}</p>
      {children && <div className='max-w-sm text-sm text-muted'>{children}</div>}
    </div>
  );
}
