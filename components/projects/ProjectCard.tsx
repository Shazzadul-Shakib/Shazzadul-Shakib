import Image from 'next/image';
import { FaGithub } from 'react-icons/fa6';
import { HiArrowUpRight } from 'react-icons/hi2';
import Tags from '@/components/ui/Tags';
import { buttonStyles } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { ProjectItem } from '@/lib/types';

const isLink = (url?: string) => Boolean(url && url !== '#');

export function ProjectLinks({ project }: { project: ProjectItem }) {
  const repos = [
    { label: 'Client', href: project.clientUrl },
    { label: 'Server', href: project.serverUrl },
  ].filter((repo) => isLink(repo.href));

  return (
    <div className='relative z-10 flex flex-wrap items-center gap-x-4 gap-y-2'>
      {isLink(project.liveUrl) && (
        <a href={project.liveUrl} target='_blank' rel='noopener noreferrer' className={buttonStyles('primary', 'sm')}>
          Live demo <HiArrowUpRight aria-hidden />
        </a>
      )}
      {repos.map((repo) => (
        <a key={repo.label} href={repo.href} target='_blank' rel='noopener noreferrer' className='link'>
          <FaGithub aria-hidden /> {repo.label}
        </a>
      ))}
    </div>
  );
}

/** A screenshot in a browser frame, so every project reads as a shipped web app. */
export function ProjectShot({ project }: { project: ProjectItem }) {
  let host = project.title;
  try {
    host = new URL(project.liveUrl ?? '').host;
  } catch {}

  return (
    <div className='overflow-hidden rounded-xl border border-line bg-ink'>
      <div className='flex items-center gap-1.5 border-b border-line px-3 py-2'>
        {[0, 1, 2].map((dot) => (
          <span key={dot} className='h-2 w-2 rounded-full bg-line-strong' />
        ))}
        <span className='ml-2 truncate font-mono text-[11px] text-muted'>{host}</span>
      </div>
      <div className='relative aspect-[16/10]'>
        {project.image && (
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes='(min-width: 1024px) 560px, 100vw'
            className='object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]'
          />
        )}
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  wide?: boolean;
  headingLevel?: 'h2' | 'h3';
  onPreview?: () => void;
}

export default function ProjectCard({ project, wide, headingLevel: Heading = 'h3', onPreview }: ProjectCardProps) {
  const hidden = project.tech.length - 5;

  return (
    <article className={cn('panel spot group flex h-full flex-col gap-5 p-4', wide && 'lg:grid lg:grid-cols-2 lg:gap-8')}>
      <div className={cn(wide && 'lg:self-center')}>
        <ProjectShot project={project} />
      </div>
      <div className='flex flex-1 flex-col items-start gap-3 px-1 pb-1'>
        {project.featured && <span className='tag !border-cyan/40 !text-cyan'>Featured</span>}
        <Heading className='text-2xl font-semibold tracking-tight'>{project.title}</Heading>
        <p className='line-clamp-3 leading-relaxed text-muted'>{project.description}</p>
        <Tags items={hidden > 0 ? [...project.tech.slice(0, 5), `+${hidden} more`] : project.tech} />
        <div className='mt-auto flex w-full flex-wrap items-center justify-between gap-3 pt-2'>
          <ProjectLinks project={project} />
          {onPreview && (
            <button type='button' onClick={onPreview} className='link'>
              Details
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
