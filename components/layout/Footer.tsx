import Link from 'next/link';
import SocialLinks from '@/components/ui/SocialLinks';
import { navLinks, siteConfig } from '@/utils/constants';

export default function Footer() {
  return (
    <footer className='mt-10 border-t border-line bg-panel/60'>
      <div className='shell flex flex-col gap-8 py-10'>
        <div className='flex flex-wrap items-center justify-between gap-6'>
          <p className='font-mono text-sm'>
            <span className='text-cyan'>~/</span>shakib
          </p>
          <ul className='flex flex-wrap gap-x-6 gap-y-2'>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className='text-sm text-muted hover:text-fg'>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <SocialLinks />
        </div>
        <div className='flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-sm text-muted'>
          <p>
            © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.role}
          </p>
          <a href='#' className='hover:text-fg'>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
