import { HiOutlineBriefcase } from 'react-icons/hi2';
import ExpandableList from '@/components/ui/ExpandableList';
import Section from '@/components/ui/Section';
import Tags from '@/components/ui/Tags';
import { getExperiences } from '@/lib/queries';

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
              <ExpandableList items={exp.description} />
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
