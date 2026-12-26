import { HiArrowUpRight, HiArrowDownTray } from 'react-icons/hi2';
import { buttonStyles } from '@/components/ui/Button';
import SocialLinks from '@/components/ui/SocialLinks';
import SkillIcon from '@/components/ui/SkillIcon';
import DevCard from './DevCard';
import { getDevInfo, getSkillGroups } from '@/lib/queries';
import { getAboutStats } from '@/lib/aboutStats';
import { getResumeUrl } from '@/lib/siteSettings';
import { siteConfig } from '@/utils/constants';

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as React.CSSProperties;

export default async function HeroSection() {
  const [devInfo, resumeUrl, stats, groups] = await Promise.all([
    getDevInfo(),
    getResumeUrl(),
    getAboutStats(),
    getSkillGroups(),
  ]);
  const skills = groups.flatMap((g) => g.skills);

  return (
    <section id='hero' className='pt-12 sm:pt-20'>
      <div className='shell grid items-center gap-12 lg:grid-cols-12'>
        <div className='lg:col-span-7'>
          <p className='rise mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-sm text-cyan'>
            <span className='relative flex h-2 w-2'>
              <span className='absolute h-full w-full animate-ping rounded-full bg-cyan motion-reduce:hidden' />
              <span className='relative h-2 w-2 rounded-full bg-cyan' />
            </span>
            Actually for hire
          </p>
          <h1 className='rise text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-7xl lg:text-[5rem]' style={delay(60)}>
            Shazzadul Islam Shakib
          </h1>
          <p className='rise mt-5 font-mono text-xl text-accent-bright sm:text-2xl' style={delay(120)}>
            {siteConfig.role}
          </p>
          <p className='rise mt-5 max-w-xl text-lg leading-relaxed text-muted' style={delay(180)}>
            Specializing in the MERN stack, but the stack doesn&apos;t matter to me. Love to see the
            solution of a problem in visual.
          </p>
          <div className='rise mt-9 flex flex-wrap items-center gap-3' style={delay(240)}>
            <a href={resumeUrl} target='_blank' rel='noopener noreferrer' className={buttonStyles('primary', 'lg')}>
              <HiArrowDownTray aria-hidden /> View resume
            </a>
            <a href='#projects' className={buttonStyles('secondary', 'lg')}>
              See my work <HiArrowUpRight aria-hidden />
            </a>
            <SocialLinks className='sm:ml-3' />
          </div>
        </div>
        <div className='lg:col-span-5'>
          <DevCard items={devInfo} />
        </div>
      </div>

      <dl className='shell mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4'>
        {stats.map((stat) => (
          <div key={stat.label} className='panel spot flex flex-col-reverse gap-1 p-5'>
            <dt className='text-sm text-muted'>{stat.label}</dt>
            <dd className='font-mono text-3xl font-semibold tabular-nums'>{stat.value}</dd>
          </div>
        ))}
      </dl>

      {/* The list is doubled so the loop has no seam; the copy is hidden from readers. */}
      <div className='mt-14 overflow-hidden border-y border-line bg-panel/50 py-4 motion-reduce:overflow-x-auto'>
        <div className='marquee flex w-max'>
          {[false, true].map((copy) => (
            <ul key={String(copy)} aria-hidden={copy || undefined} className='flex shrink-0'>
              {skills.map((skill) => (
                <li key={skill} className='flex items-center gap-2 px-6 text-sm text-muted'>
                  <span className='text-lg text-accent-bright'>
                    <SkillIcon name={skill} />
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
