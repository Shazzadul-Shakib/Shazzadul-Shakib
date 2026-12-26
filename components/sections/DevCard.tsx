import type { DevInfoItem } from '@/lib/types';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as React.CSSProperties;

/** The hero's signature: live, admin-edited facts shown in an editor window. */
export default function DevCard({ items }: { items: DevInfoItem[] }) {
  const lines: React.ReactNode[] = [
    <>
      <span className='text-accent'>const</span> <span className='text-cyan'>developer</span> = {'{'}
    </>,
    ...items.map((item) => (
      <>
        {'  '}
        <span className='text-accent-bright'>{item.key}</span>:{' '}
        <span className={item.valueType === 'string' ? 'text-cyan' : 'text-[#ffc778]'}>
          {item.valueType === 'string' ? `'${item.value}'` : item.value}
        </span>
        ,
      </>
    )),
    <>{'}'};</>,
  ];

  return (
    <figure className='panel rise overflow-hidden !bg-panel' style={delay(200)}>
      <figcaption className='flex items-center gap-2 border-b border-line px-4 py-3'>
        {['bg-danger', 'bg-[#ffc778]', 'bg-cyan'].map((color) => (
          <span key={color} className={`h-3 w-3 rounded-full ${color}`} />
        ))}
        <span className='ml-3 rounded-md bg-raised px-2.5 py-1 font-mono text-xs'>developer.ts</span>
      </figcaption>
      <ol className='py-4 font-mono text-[13px] leading-7'>
        {lines.map((line, i) => (
          <li key={i} className='rise grid grid-cols-[3rem_1fr] pr-4' style={delay(350 + i * 70)}>
            <span aria-hidden className='select-none pr-4 text-right text-muted/50'>
              {i + 1}
            </span>
            <code className='whitespace-pre-wrap break-words'>{line}</code>
          </li>
        ))}
      </ol>
      <p className='flex justify-between border-t border-line px-4 py-2 font-mono text-[11px] text-muted'>
        <span>TypeScript</span>
        <span>UTF-8</span>
      </p>
    </figure>
  );
}
