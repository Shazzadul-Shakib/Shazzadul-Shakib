import { notFound } from 'next/navigation';
import BlogForm from '@/components/admin/BlogForm';
import PageHeader from '@/components/admin/PageHeader';
import { connectDB } from '@/lib/db';
import Blog from '@/models/Blog';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Edit Blog Post' };

async function getBlog(id: string) {
  try {
    await connectDB();
    const blog = await Blog.findById(id).lean();
    return blog ? JSON.parse(JSON.stringify(blog)) : null;
  } catch {
    return null;
  }
}

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) notFound();

  return (
    <>
      <PageHeader title='Edit post' description={<span className='font-mono'>/{blog.slug}</span>} />
      <BlogForm mode='edit' initialData={blog} />
    </>
  );
}
