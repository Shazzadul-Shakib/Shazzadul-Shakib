'use client';
import { useState } from 'react';
import Dialog from '@/components/ui/Dialog';
import EmptyState from '@/components/ui/EmptyState';
import Tags from '@/components/ui/Tags';
import { Chips, SearchInput, Select } from '@/components/ui/Filters';
import { useListQuery } from '@/lib/useListQuery';
import { cn } from '@/lib/utils';
import type { ProjectItem } from '@/lib/types';
import ProjectCard, { ProjectLinks, ProjectShot } from './ProjectCard';

interface Props {
  projects: ProjectItem[];
  /** Adds search, technology chips and sorting. */
  filterable?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export default function ProjectGallery({ projects, filterable, headingLevel }: Props) {
  const [preview, setPreview] = useState<ProjectItem | null>(null);
  const list = useListQuery(projects, {
    text: (p) => `${p.title} ${p.description} ${p.tech.join(' ')}`,
    filters: { tech: (p, v) => p.tech.includes(v) },
    sorts: filterable
      ? { featured: () => 0, name: (a, b) => a.title.localeCompare(b.title) }
      : undefined,
  });

  // The most used technologies, so the chip row stays short.
  const counts = new Map<string, number>();
  projects.forEach((p) => p.tech.forEach((t) => t.length <= 24 && counts.set(t, (counts.get(t) ?? 0) + 1)));
  const top = [...counts].sort((a, b) => b[1] - a[1]).slice(0, 8);

  return (
    <>
      {filterable && (
        <div className='mb-8 flex flex-col gap-3'>
          <div className='flex flex-wrap gap-3'>
            <SearchInput label='Search projects' value={list.search} onChange={list.setSearch} />
            <Select
              label='Sort projects'
              value={list.sort}
              onChange={list.setSort}
              options={[
                { value: 'featured', label: 'Featured first' },
                { value: 'name', label: 'Name A–Z' },
              ]}
            />
          </div>
          <Chips
            label='Filter by technology'
            value={list.values.tech}
            onChange={(v) => list.setValue('tech', v)}
            options={[{ value: '', label: 'All' }, ...top.map(([t, count]) => ({ value: t, label: t, count }))]}
          />
        </div>
      )}

      {list.total ? (
        <ul className='grid gap-6 lg:grid-cols-2'>
          {list.results.map((project, i) => {
            // An odd one out (including a single project) spans the row.
            const wide = i === 0 && list.total % 2 === 1;
            return (
              <li key={project.id} className={cn('reveal', wide && 'lg:col-span-2')}>
                <ProjectCard project={project} wide={wide} headingLevel={headingLevel} onPreview={() => setPreview(project)} />
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState title='No matching projects'>
          <button type='button' className='link' onClick={list.reset}>
            Clear filters
          </button>
        </EmptyState>
      )}

      <Dialog open={preview !== null} onClose={() => setPreview(null)} title={preview?.title ?? ''} size='lg'>
        {preview && (
          <div className='group flex flex-col items-start gap-5'>
            <div className='w-full'>
              <ProjectShot project={preview} />
            </div>
            <p className='leading-relaxed text-muted'>{preview.description}</p>
            <Tags items={preview.tech} />
            <div className='flex w-full flex-wrap justify-between gap-3'>
              <ProjectLinks project={preview} />
              <button type='button' className='link' onClick={() => setPreview(null)}>
                Close
              </button>
            </div>
          </div>
        )}
      </Dialog>
    </>
  );
}
