export default function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <header className='mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5'>
      <div>
        <h1 className='text-2xl font-semibold tracking-tight'>{title}</h1>
        {description && <p className='mt-1 text-sm text-muted'>{description}</p>}
      </div>
      {action}
    </header>
  );
}
