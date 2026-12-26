'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import {
  HiArrowLeftOnRectangle,
  HiBars3,
  HiCog6Tooth,
  HiEnvelope,
  HiGlobeAlt,
  HiHome,
  HiPencilSquare,
  HiSquares2X2,
  HiXMark,
} from 'react-icons/hi2';
import { cn } from '@/lib/utils';

const ROOT = '/admin/dashboard';

const menu = [
  { label: 'Overview', href: ROOT, Icon: HiHome },
  { label: 'Blogs', href: `${ROOT}/blogs`, Icon: HiPencilSquare },
  { label: 'Messages', href: `${ROOT}/messages`, Icon: HiEnvelope },
  { label: 'Content', href: `${ROOT}/content`, Icon: HiSquares2X2 },
  { label: 'Settings', href: `${ROOT}/settings`, Icon: HiCog6Tooth },
];

const itemClass = 'flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors';
const idleClass = 'text-muted hover:bg-raised hover:text-fg';

export default function DashboardSidebar({ unread }: { unread: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === ROOT ? pathname === href : pathname.startsWith(href));

  return (
    <aside className='shrink-0 border-b border-line bg-panel/90 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-60 lg:flex-col lg:border-b-0 lg:border-r'>
      <div className='flex h-16 items-center justify-between px-4 lg:px-5'>
        <p className='flex items-center gap-2.5 font-semibold'>
          <Image src='/logoW.png' width={28} height={28} alt='' /> Admin
        </p>
        <button
          type='button'
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className='icon-btn lg:hidden'
        >
          {open ? <HiXMark size={22} /> : <HiBars3 size={22} />}
        </button>
      </div>

      <div className={cn('flex-1 flex-col justify-between gap-4 p-3 lg:flex', open ? 'flex' : 'hidden')}>
        <nav aria-label='Admin' className='flex flex-col gap-1'>
          {menu.map(({ label, href, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={isActive(href) ? 'page' : undefined}
              className={cn(itemClass, isActive(href) ? 'bg-accent/15 text-fg' : idleClass)}
            >
              <Icon size={18} aria-hidden /> {label}
              {label === 'Messages' && unread > 0 && (
                <span className='ml-auto rounded-full bg-cyan px-2 py-0.5 text-xs font-semibold text-ink'>
                  {unread}
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className='flex flex-col gap-1 border-t border-line pt-3'>
          <Link href='/' className={cn(itemClass, idleClass)}>
            <HiGlobeAlt size={18} aria-hidden /> Visit site
          </Link>
          <button type='button' onClick={() => signOut({ callbackUrl: '/' })} className={cn(itemClass, idleClass)}>
            <HiArrowLeftOnRectangle size={18} aria-hidden /> Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
