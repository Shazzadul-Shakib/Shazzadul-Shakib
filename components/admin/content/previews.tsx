import ProjectCard from '@/components/projects/ProjectCard';
import DevCard from '@/components/sections/DevCard';
import SkillIcon from '@/components/ui/SkillIcon';
import Tags from '@/components/ui/Tags';
import { isImageSrc } from '@/lib/utils';
import type { Item, ResourceKey } from './resources';

/** How an item will look on the public site, built from the same components. */
export const previews: Record<ResourceKey, (item: Item, siblings: Item[]) => React.ReactNode> = {
  projects: (p) => (
    <ProjectCard
      project={{
        id: p._id,
        title: p.title || 'Project title',
        description: p.description || 'Project description',
        image: isImageSrc(p.image) ? p.image : '',
        tech: p.tech ?? [],
        featured: p.featured,
        liveUrl: p.liveUrl,
        clientUrl: p.clientUrl,
        serverUrl: p.serverUrl,
      }}
    />
  ),
  skills: (s) => (
    <div className='panel flex items-center gap-3 p-3'>
      <span className='icon-tile'>
        <SkillIcon name={s.name || '?'} />
      </span>
      <span>
        <span className='block text-sm font-medium'>{s.name || 'Skill name'}</span>
        <span className='block text-xs text-muted'>{s.category}</span>
      </span>
    </div>
  ),
  experiences: (e) => (
    <div className='panel flex flex-col gap-3 p-5'>
      <p className='text-lg font-semibold'>{e.role || 'Role'}</p>
      <p className='text-sm text-accent-bright'>{e.company || 'Company'}</p>
      <p className='font-mono text-xs text-cyan'>
        {e.period} · {e.type}
      </p>
      <ul className='list-disc pl-5 text-sm text-muted'>
        {(e.description ?? []).map((line: string, i: number) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
      <Tags items={[...new Set<string>(e.tech ?? [])]} />
    </div>
  ),
  devInfo: (edited, siblings) => {
    const merged = siblings.some((i) => i._id === edited._id)
      ? siblings.map((i) => (i._id === edited._id ? edited : i))
      : [...siblings, edited];
    return (
      <DevCard
        items={merged
          .filter((i) => i.visible && i.key)
          .map((i) => ({ _id: i._id, key: i.key, value: i.value, valueType: i.valueType }))}
      />
    );
  },
};
