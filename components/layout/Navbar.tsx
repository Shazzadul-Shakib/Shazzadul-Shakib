'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { HiBars3, HiXMark } from 'react-icons/hi2';
import { navLinks } from '@/utils/constants';
import { buttonStyles } from '@/components/ui/Button';
import SocialLinks from '@/components/ui/SocialLinks';
import { cn } from '@/lib/utils';

/** Tracks which home-page section is under the header. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState('');

  useEffect(() => {
    if (!enabled) return setActive('');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return active;
}

export default function Navbar({ resumeUrl }: { resumeUrl: string }) {
  const pathname = usePathname();
  const active = useActiveSection(pathname === '/');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return pathname === '/' && active === href.slice(2);
    if (pathname === '/') return active === href.slice(1);
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const links = navLinks.map(({ label, href }) => (
    <li key={label}>
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={isActive(href) ? 'true' : undefined}
        className={cn(
          'block rounded-md px-3 py-3 text-base font-medium transition-colors md:py-2 md:text-sm',
          isActive(href) ? 'bg-accent/15 text-fg' : 'text-muted hover:text-fg',
        )}
      >
        {label}
      </Link>
    </li>
  ));

  const resume = (className: string) => (
    <a href={resumeUrl} target='_blank' rel='noopener noreferrer' className={buttonStyles('primary', 'sm', className)}>
      Resume
    </a>
  );

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-md'>
      <nav aria-label='Main' className='shell flex h-16 items-center justify-between gap-4'>
        <Link href='/' className='flex items-center gap-2.5 font-semibold tracking-tight'>
          <Image src='/logoW.png' width={28} height={28} alt='' />
          Shakib
        </Link>

        <ul className='hidden items-center gap-1 md:flex'>{links}</ul>

        <div className='flex items-center gap-2'>
          {resume('hidden sm:inline-flex')}
          <button
            type='button'
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls='mobile-menu'
            aria-label={open ? 'Close menu' : 'Open menu'}
            className='icon-btn md:hidden'
          >
            {open ? <HiXMark size={22} /> : <HiBars3 size={22} />}
          </button>
        </div>
      </nav>
      <div aria-hidden className='scroll-progress absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-accent to-cyan' />

      {open && (
        <div id='mobile-menu' className='h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-ink md:hidden'>
          <div className='shell flex flex-col gap-6 py-6'>
            <ul className='divide-y divide-line'>{links}</ul>
            {resume('w-full')}
            <SocialLinks />
          </div>
        </div>
      )}
    </header>
  );
}
