import { BackEnd, FrontEnd, Tools } from '@/utils/skillIcons';

const icons = new Map([...FrontEnd, ...BackEnd, ...Tools].map((s) => [s.title.toLowerCase(), s.icon]));

/** Brand mark when we have one, otherwise the skill's initials. */
export default function SkillIcon({ name }: { name: string }) {
  return (
    <span aria-hidden className='inline-flex'>
      {icons.get(name.toLowerCase()) ?? <span className='font-mono text-sm'>{name.slice(0, 2)}</span>}
    </span>
  );
}
