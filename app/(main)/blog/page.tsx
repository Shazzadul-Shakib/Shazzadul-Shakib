import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import BlogExplorer from '@/components/blog/BlogExplorer';
import { getPublishedBlogs } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts, tutorials, and notes from my development journey.',
};

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const [{ tag }, posts] = await Promise.all([searchParams, getPublishedBlogs()]);

  return (
    <Section as='h1' title='Blog' subtitle='Thoughts, tutorials, and notes from my development journey.'>
      <BlogExplorer key={tag} posts={posts} initialTag={tag} />
    </Section>
  );
}
