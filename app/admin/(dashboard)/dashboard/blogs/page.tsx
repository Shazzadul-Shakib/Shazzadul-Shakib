import Link from 'next/link';
import type { Metadata } from 'next';
import { HiPlus } from 'react-icons/hi2';
import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
import { buttonStyles } from '@/components/ui/Button';
import PageHeader from '@/components/admin/PageHeader';
import BlogsManager, { type AdminPost } from '@/components/admin/BlogsManager';

export const metadata: Metadata = { title: 'Blogs' };
export const dynamic = 'force-dynamic';

async function getBlogs(): Promise<AdminPost[]> {
  try {
    await connectDB();
    return JSON.parse(JSON.stringify(await Blog.find({}).sort({ createdAt: -1 }).lean()));
  } catch {
    return [];
  }
}

export default async function AdminBlogsPage() {
  return (
    <>
      <PageHeader
        title='Blogs'
        description='Search, preview, publish and edit your posts.'
        action={
          <Link href='/admin/dashboard/blogs/new' className={buttonStyles()}>
            <HiPlus aria-hidden /> New post
          </Link>
        }
      />
      <BlogsManager posts={await getBlogs()} />
    </>
  );
}
