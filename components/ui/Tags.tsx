export default function Tags({ items }: { items: string[] }) {
  return (
    <ul className='flex flex-wrap gap-1.5'>
      {items.map((item) => (
        <li key={item} className='tag'>
          {item}
        </li>
      ))}
    </ul>
  );
}
