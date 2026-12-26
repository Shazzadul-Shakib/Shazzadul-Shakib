import Link from 'next/link';
import type { Metadata } from 'next';
import {
  HiOutlineBriefcase,
  HiOutlineCpuChip,
  HiOutlineEnvelope,
  HiOutlinePencilSquare,
  HiOutlineRectangleStack,
  HiPlus,
} from 'react-icons/hi2';
import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
import Skill from '@/models/Skill';
import Project from '@/models/Project';
import Experience from '@/models/Experience';
import Message from '@/models/Message';
import PageHeader from '@/components/admin/PageHeader';
import StatusPill from '@/components/admin/StatusPill';
import { buttonStyles } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = { title: 'Admin Dashboard' };
export const dynamic = 'force-dynamic';

type Recent = { _id: string; createdAt: string; name?: string; title?: string; isRead?: boolean; published?: boolean };

async function getOverview() {
  try {
    await connectDB();
    const [blogs, drafts, skills, projects, experiences, messages, unread, posts, inbox, categories] = await Promise.all([
      Blog.countDocuments({}),
      Blog.countDocuments({ published: false }),
      Skill.countDocuments({}),
      Project.countDocuments({}),
      Experience.countDocuments({}),
      Message.countDocuments({}),
      Message.countDocuments({ isRead: false }),
      Blog.find({}).sort({ createdAt: -1 }).limit(5).select('title published createdAt').lean(),
      Message.find({}).sort({ createdAt: -1 }).limit(5).select('name isRead createdAt').lean(),
      Skill.aggregate<{ _id: string; count: number }>([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    ]);
    return JSON.parse(
      JSON.stringify({ ok: true, blogs, drafts, skills, projects, experiences, messages, unread, posts, inbox, categories }),
    );
  } catch {
    return { ok: false, blogs: 0, drafts: 0, skills: 0, projects: 0, experiences: 0, messages: 0, unread: 0, posts: [], inbox: [], categories: [] };
  }
}

function RecentList({ title, href, empty, rows }: { title: string; href: string; empty: string; rows: React.ReactNode[] }) {
  return (
    <section className='panel p-5'>
      <div className='mb-3 flex items-center justify-between'>
        <h2 className='font-semibold'>{title}</h2>
        <Link href={href} className='link'>
          View all
        </Link>
      </div>
      {rows.length ? <ul className='divide-y divide-line'>{rows}</ul> : <p className='py-6 text-sm text-muted'>{empty}</p>}
    </section>
  );
}

const Row = ({ label, date, active, status }: { label: string; date: string; active: boolean; status: string }) => (
  <li className='flex items-center gap-3 py-3'>
    <span className='min-w-0 flex-1'>
      <span className='block truncate text-sm font-medium'>{label}</span>
      <span className='block text-xs text-muted'>{formatDate(date)}</span>
    </span>
    <StatusPill active={active}>{status}</StatusPill>
  </li>
);

export default async function AdminDashboardPage() {
  const data = await getOverview();
  const root = '/admin/dashboard';

  const tiles = [
    { label: 'Posts', value: data.blogs, note: `${data.drafts} drafts`, href: 'blogs', Icon: HiOutlinePencilSquare },
    { label: 'Messages', value: data.messages, note: `${data.unread} unread`, href: 'messages', Icon: HiOutlineEnvelope },
    { label: 'Projects', value: data.projects, note: 'in portfolio', href: 'content', Icon: HiOutlineRectangleStack },
    { label: 'Skills', value: data.skills, note: 'in tech stack', href: 'content', Icon: HiOutlineCpuChip },
    { label: 'Experience', value: data.experiences, note: 'roles', href: 'content', Icon: HiOutlineBriefcase },
  ];
  const most = Math.max(1, ...data.categories.map((c: { count: number }) => c.count));

  return (
    <>
      <PageHeader
        title='Overview'
        description='What needs your attention across the portfolio.'
        action={
          <Link href={`${root}/blogs/new`} className={buttonStyles()}>
            <HiPlus aria-hidden /> New post
          </Link>
        }
      />
      {!data.ok && (
        <p role='alert' className='mb-4 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger'>
          The database could not be reached, so these counts are not real.
        </p>
      )}
      <ul className='grid grid-cols-2 gap-3 lg:grid-cols-5'>
        {tiles.map(({ label, value, note, href, Icon }) => (
          <li key={label}>
            <Link href={`${root}/${href}`} className='panel spot flex h-full flex-col gap-3 p-4'>
              <span className='icon-tile'>
                <Icon aria-hidden />
              </span>
              <span className='font-mono text-3xl font-semibold tabular-nums'>{value}</span>
              <span className='text-sm'>
                {label} <span className='block text-xs text-muted'>{note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className='mt-4 grid gap-4 lg:grid-cols-2'>
        <RecentList
          title='Latest messages'
          href={`${root}/messages`}
          empty='No messages yet.'
          rows={data.inbox.map((m: Recent) => (
            <Row key={m._id} label={m.name!} date={m.createdAt} active={!m.isRead} status={m.isRead ? 'Read' : 'Unread'} />
          ))}
        />
        <RecentList
          title='Latest posts'
          href={`${root}/blogs`}
          empty='No posts yet.'
          rows={data.posts.map((p: Recent) => (
            <Row key={p._id} label={p.title!} date={p.createdAt} active={p.published!} status={p.published ? 'Published' : 'Draft'} />
          ))}
        />
      </div>

      {data.categories.length > 0 && (
        <section className='panel mt-4 p-5'>
          <h2 className='mb-4 font-semibold'>Skills by category</h2>
          <ul className='flex flex-col gap-3'>
            {data.categories.map((c: { _id: string; count: number }) => (
              <li key={c._id} className='grid grid-cols-[6rem_1fr_2rem] items-center gap-3 text-sm'>
                <span className='text-muted'>{c._id}</span>
                <span className='h-2 rounded-full bg-raised'>
                  <span className='block h-full rounded-full bg-gradient-to-r from-accent to-cyan' style={{ width: `${(c.count / most) * 100}%` }} />
                </span>
                <span className='text-right font-mono tabular-nums'>{c.count}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
