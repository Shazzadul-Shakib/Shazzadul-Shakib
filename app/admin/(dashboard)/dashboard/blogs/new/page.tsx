import type { Metadata } from 'next';
import PageHeader from '@/components/admin/PageHeader';
import BlogForm from '@/components/admin/BlogForm';

export const metadata: Metadata = { title: 'New post' };

export default function Page() {
  return (
    <>
      <PageHeader title='New post' description='Write and publish a new blog post.' />
      <BlogForm mode='create' />
    </>
  );
}
