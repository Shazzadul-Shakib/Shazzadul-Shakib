import Image from 'next/image';
import Link from 'next/link';
import { formatDate, readingTime } from '@/lib/utils';

export interface ArticleData {
  title: string;
  content: string;
  tags: string[];
  coverImage?: string;
  createdAt?: string;
}

/** One rendering of a post, shared by the public page and the admin previews. */
export default function Article({ post, linkTags }: { post: ArticleData; linkTags?: boolean }) {
  return (
    <>
      <header className='mb-10 border-b border-line pb-8'>
        <h1 className='text-3xl font-semibold leading-tight tracking-tight sm:text-5xl'>{post.title || 'Untitled post'}</h1>
        <p className='mt-6 font-mono text-xs text-cyan'>
          {formatDate(post.createdAt ?? new Date())} · {readingTime(post.content)} min read
        </p>
        <ul className='mt-4 flex flex-wrap gap-2'>
          {post.tags.map((tag) => (
            <li key={tag}>
              {linkTags ? (
                <Link href={`/blog?tag=${encodeURIComponent(tag)}`} className='tag hover:border-accent hover:text-fg'>
                  {tag}
                </Link>
              ) : (
                <span className='tag'>{tag}</span>
              )}
            </li>
          ))}
        </ul>
      </header>

      {post.coverImage && (
        <div className='relative mb-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line'>
          <Image src={post.coverImage} fill sizes='(min-width: 768px) 720px, 100vw' alt='' className='object-cover' />
        </div>
      )}

      <div className='prose-content text-[1.0625rem] text-fg/90' dangerouslySetInnerHTML={{ __html: post.content }} />
    </>
  );
}
