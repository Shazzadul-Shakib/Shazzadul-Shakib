import { HiOutlineBriefcase } from 'react-icons/hi2';
import Section from '@/components/ui/Section';
import Tags from '@/components/ui/Tags';
import { getExperiences } from '@/lib/queries';

const Bullets = ({ items }: { items: string[] }) => (
  <ul className='list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-cyan'>
    {items.map((point) => (
      <li key={point}>{point}</li>
    ))}
  </ul>
);

export default async function ExperienceSection() {
  const experiences = await getExperiences();

  return (
    <Section id='experience' title='Experience' subtitle="Where I've worked and what I've built along the way.">
      <ol className='relative flex flex-col gap-6 before:absolute before:bottom-6 before:left-[21px] before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent md:before:block'>
        {experiences.map((exp) => (
          <li key={exp.id} className='reveal relative md:pl-16'>
            <span aria-hidden className='icon-tile absolute left-0 top-5 hidden md:inline-flex'>
              <HiOutlineBriefcase />
            </span>
            <article className='panel spot p-5 sm:p-7'>
              <div className='mb-4 flex flex-wrap items-start justify-between gap-3'>
                <div>
                  <h3 className='text-xl font-semibold tracking-tight sm:text-2xl'>{exp.role}</h3>
                  <p className='mt-1 text-accent-bright'>{exp.company}</p>
                </div>
                <div className='flex flex-wrap gap-2 font-mono text-xs'>
                  <span className='tag !text-cyan'>{exp.period}</span>
                  <span className='tag'>{exp.type}</span>
                </div>
              </div>
              <Bullets items={exp.description.slice(0, 3)} />
              {exp.description.length > 3 && (
                <details className='group mt-2'>
                  <summary className='link mb-2 cursor-pointer list-none'>
                    <span className='group-open:hidden'>Show {exp.description.length - 3} more</span>
                    <span className='hidden group-open:inline'>Show less</span>
                  </summary>
                  <Bullets items={exp.description.slice(3)} />
                </details>
              )}
              <div className='mt-5 border-t border-line pt-4'>
                <Tags items={exp.tech} />
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
