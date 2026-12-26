'use client';
import { Chips, SearchInput } from '@/components/ui/Filters';
import SkillIcon from '@/components/ui/SkillIcon';
import { useListQuery } from '@/lib/useListQuery';
import type { SkillGroup } from '@/lib/types';

export default function SkillExplorer({ groups }: { groups: SkillGroup[] }) {
  const all = groups.flatMap((g) => g.skills.map((name) => ({ name, group: g.title })));
  const list = useListQuery(all, {
    text: (s) => s.name,
    filters: { group: (s, v) => s.group === v },
  });

  return (
    <div className='panel p-5 sm:p-7'>
      <div className='mb-6 flex flex-wrap items-center gap-3'>
        <Chips
          label='Skill category'
          value={list.values.group}
          onChange={(v) => list.setValue('group', v)}
          options={[
            { value: '', label: 'All', count: all.length },
            ...groups.map((g) => ({ value: g.title, label: g.title, count: g.skills.length })),
          ]}
        />
        <SearchInput label='Search skills' value={list.search} onChange={list.setSearch} className='lg:max-w-64 lg:ml-auto' />
      </div>

      {list.total ? (
        <ul className='grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5'>
          {list.results.map((skill) => (
            <li key={`${skill.group}-${skill.name}`} className='spot flex items-center gap-3 rounded-xl border border-line p-3'>
              <span className='icon-tile'>
                <SkillIcon name={skill.name} />
              </span>
              <span className='min-w-0'>
                <span className='block truncate text-sm font-medium'>{skill.name}</span>
                <span className='block truncate text-xs text-muted'>{skill.group}</span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className='py-10 text-center text-muted'>No skill matches “{list.search}”.</p>
      )}
    </div>
  );
}
