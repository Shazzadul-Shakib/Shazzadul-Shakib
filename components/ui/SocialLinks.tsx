import { socialLinks } from '@/utils/constants';
import { cn } from '@/lib/utils';

export default function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex gap-1', className)}>
      {socialLinks.map(({ href, Icon, label }) => (
        <li key={label}>
          <a href={href} target='_blank' rel='noopener noreferrer' aria-label={label} className='icon-btn'>
            <Icon size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
