import Image from 'next/image';
import Link from 'next/link';
import { HiArrowUpRight } from 'react-icons/hi2';
import Tags from '@/components/ui/Tags';
import { formatDate } from '@/lib/utils';
import type { BlogSummary } from '@/lib/types';

export default function PostList({
  posts,
  headingLevel: Heading = 'h3',
}: {
  posts: BlogSummary[];
  headingLevel?: 'h2' | 'h3';
}) {
  return (
    <ul className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
      {posts.map((post) => (
        <li key={post._id} className='reveal'>
          <article className='panel spot group relative flex h-full flex-col gap-4 p-4'>
            {post.coverImage && (
              <div className='relative aspect-[16/9] overflow-hidden rounded-xl border border-line'>
                <Image src={post.coverImage} alt='' fill sizes='(min-width: 1024px) 360px, 100vw' className='object-cover' />
              </div>
            )}
            <div className='flex flex-1 flex-col items-start gap-3 px-1'>
              <time dateTime={post.createdAt} className='font-mono text-xs text-cyan'>
                {formatDate(post.createdAt)}
              </time>
              <Heading className='text-xl font-semibold tracking-tight'>
                <Link href={`/blog/${post.slug}`} className='after:absolute after:inset-0'>
                  {post.title}
                </Link>
              </Heading>
              <p className='line-clamp-3 flex-1 leading-relaxed text-muted'>{post.excerpt}</p>
              <Tags items={post.tags.slice(0, 3)} />
              <span aria-hidden className='link'>
                Read post <HiArrowUpRight />
              </span>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
