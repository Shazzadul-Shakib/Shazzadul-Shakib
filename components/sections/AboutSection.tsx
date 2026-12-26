import { HiOutlineAcademicCap, HiOutlineCodeBracket, HiOutlineCpuChip, HiOutlineMapPin, HiOutlinePuzzlePiece, HiOutlineUserGroup } from 'react-icons/hi2';
import Section from '@/components/ui/Section';
import CopyButton from '@/components/ui/CopyButton';
import { siteConfig } from '@/utils/constants';

const strengths = [
  { label: 'Problem Solving', Icon: HiOutlinePuzzlePiece },
  { label: 'Clean Code', Icon: HiOutlineCodeBracket },
  { label: 'System Design', Icon: HiOutlineCpuChip },
  { label: 'Team Collaboration', Icon: HiOutlineUserGroup },
  { label: 'Fast Learner', Icon: HiOutlineAcademicCap },
];

export default function AboutSection() {
  return (
    <Section id='about' title='About me'>
      <div className='reveal grid gap-4 lg:grid-cols-3'>
        <div className='panel spot space-y-5 p-6 leading-relaxed text-muted sm:p-9 lg:col-span-2 lg:row-span-2'>
          <p className='text-2xl leading-snug text-fg sm:text-3xl'>
            I&apos;m {siteConfig.name}, a Full-Stack Developer with a strong commitment to building
            modern, scalable web applications.
          </p>
          <p>
            I specialize in the MERN stack and PostgreSQL. My approach combines elegant front-end
            experiences with efficient, secure back-end logic. I&apos;m always excited to embrace new
            technologies and deliver impactful solutions that make a real difference.
          </p>
          <p>When not coding, I&apos;m studying how to escape infinite bug loops.</p>
        </div>

        <ul className='panel spot flex flex-col gap-3 p-6'>
          {strengths.map(({ label, Icon }) => (
            <li key={label} className='flex items-center gap-3 text-sm font-medium'>
              <span className='icon-tile !h-9 !w-9 !text-base'>
                <Icon aria-hidden />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <div className='panel spot flex flex-col items-start gap-3 p-6'>
          <p className='flex items-center gap-2 text-sm text-muted'>
            <HiOutlineMapPin aria-hidden className='text-cyan' /> Based in Bangladesh
          </p>
          <p className='break-all font-mono text-sm'>{siteConfig.email}</p>
          <CopyButton value={siteConfig.email} label='Copy email' />
        </div>
      </div>
    </Section>
  );
}
