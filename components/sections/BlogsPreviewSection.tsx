import Link from 'next/link';
import Section from '@/components/ui/Section';
import EmptyState from '@/components/ui/EmptyState';
import PostList from '@/components/blog/PostList';
import { getPublishedBlogs } from '@/lib/queries';

export default async function BlogsPreviewSection() {
  const posts = await getPublishedBlogs({ limit: 3 });

  return (
    <Section
      id='blog'
      title='Writing'
      subtitle='Thoughts, tutorials, and notes from my journey.'
      action={
        <Link href='/blog' className='link'>
          All posts
        </Link>
      }
    >
      {posts.length ? (
        <PostList posts={posts} />
      ) : (
        <EmptyState title='No posts yet'>Tutorials and notes will be published here.</EmptyState>
      )}
    </Section>
  );
}
