'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { HiArrowTopRightOnSquare, HiEye, HiPencil } from 'react-icons/hi2';
import Article from '@/components/blog/Article';
import Button from '@/components/ui/Button';
import Dialog from '@/components/ui/Dialog';
import EmptyState from '@/components/ui/EmptyState';
import { Chips, Pagination, SearchInput, Select } from '@/components/ui/Filters';
import { useListQuery } from '@/lib/useListQuery';
import { formatDate, isImageSrc } from '@/lib/utils';
import { errorMessage } from '@/lib/apiErrors';
import DeleteButton from './DeleteButton';
import StatusPill from './StatusPill';

export interface AdminPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  tags: string[];
  coverImage?: string;
  published: boolean;
  createdAt: string;
}

const time = (p: AdminPost) => new Date(p.createdAt).getTime();

export default function BlogsManager({ posts }: { posts: AdminPost[] }) {
  const router = useRouter();
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const preview = posts.find((p) => p._id === previewId);
  const list = useListQuery(posts, {
    text: (p) => `${p.title} ${p.slug} ${p.excerpt}`,
    filters: {
      status: (p, v) => (v === 'published') === p.published,
      tag: (p, v) => p.tags.includes(v),
    },
    sorts: {
      newest: (a, b) => time(b) - time(a),
      oldest: (a, b) => time(a) - time(b),
      title: (a, b) => a.title.localeCompare(b.title),
    },
    pageSize: 8,
  });
  const tags = [...new Set(posts.flatMap((p) => p.tags))].sort();
  const published = posts.filter((p) => p.published).length;

  const togglePublish = async (post: AdminPost) => {
    setBusy(post._id);
    const { _id, createdAt, title, slug, excerpt, content, tags, coverImage = '' } = post;
    try {
      const res = await fetch(`/api/blogs/${_id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, excerpt, content, tags, coverImage, published: !post.published }),
      });
      if (!res.ok) throw new Error(errorMessage((await res.json()).error));
      toast.success(post.published ? 'Moved to drafts' : 'Published');
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className='flex flex-col gap-4'>
      <Chips
        label='Status'
        value={list.values.status}
        onChange={(v) => list.setValue('status', v)}
        options={[
          { value: '', label: 'All', count: posts.length },
          { value: 'published', label: 'Published', count: published },
          { value: 'draft', label: 'Drafts', count: posts.length - published },
        ]}
      />
      <div className='flex flex-wrap gap-3'>
        <SearchInput label='Search posts' value={list.search} onChange={list.setSearch} />
        <Select
          label='Filter by tag'
          value={list.values.tag ?? ''}
          onChange={(v) => list.setValue('tag', v)}
          options={[{ value: '', label: 'All tags' }, ...tags.map((t) => ({ value: t, label: t }))]}
        />
        <Select
          label='Sort'
          value={list.sort}
          onChange={list.setSort}
          options={[
            { value: 'newest', label: 'Newest' },
            { value: 'oldest', label: 'Oldest' },
            { value: 'title', label: 'Title A–Z' },
          ]}
        />
      </div>

      {!list.total ? (
        <EmptyState title={posts.length ? 'No matching posts' : 'No blog posts yet'}>
          {posts.length ? (
            <button type='button' className='link' onClick={list.reset}>
              Clear filters
            </button>
          ) : (
            <Link href='/admin/dashboard/blogs/new' className='link'>
              Write your first post
            </Link>
          )}
        </EmptyState>
      ) : (
        <ul className='panel divide-y divide-line'>
          {list.results.map((post) => (
            <li key={post._id} className='flex flex-wrap items-center gap-4 p-4'>
              <div className='relative hidden h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-raised sm:block'>
                {isImageSrc(post.coverImage) && <Image src={post.coverImage} alt='' fill sizes='96px' className='object-cover' />}
              </div>
              <div className='min-w-48 flex-1'>
                <p className='truncate font-medium'>{post.title}</p>
                <p className='truncate text-xs text-muted'>
                  {formatDate(post.createdAt)} · {post.tags.join(', ')}
                </p>
              </div>
              <StatusPill active={post.published}>{post.published ? 'Published' : 'Draft'}</StatusPill>
              <div className='flex items-center gap-1'>
                <Button variant='secondary' size='sm' loading={busy === post._id} onClick={() => togglePublish(post)}>
                  {post.published ? 'Unpublish' : 'Publish'}
                </Button>
                <button type='button' className='icon-btn' aria-label={`Preview ${post.title}`} title='Preview' onClick={() => setPreviewId(post._id)}>
                  <HiEye size={16} />
                </button>
                <Link href={`/admin/dashboard/blogs/edit/${post._id}`} className='icon-btn' aria-label={`Edit ${post.title}`} title='Edit'>
                  <HiPencil size={16} />
                </Link>
                <DeleteButton endpoint={`/api/blogs/${post._id}`} noun='Post' name={post.title} />
              </div>
            </li>
          ))}
        </ul>
      )}
      <Pagination page={list.page} pages={list.pages} onChange={list.setPage} />

      <Dialog open={Boolean(preview)} onClose={() => setPreviewId(null)} title='Preview' size='lg'>
        {preview && (
          <>
            <div className='mb-6 flex flex-wrap justify-end gap-3'>
              {preview.published && (
                <a href={`/blog/${preview.slug}`} target='_blank' rel='noopener noreferrer' className='link'>
                  Open live page <HiArrowTopRightOnSquare aria-hidden />
                </a>
              )}
              <Button variant='secondary' size='sm' onClick={() => setPreviewId(null)}>
                Close
              </Button>
            </div>
            <Article post={preview} />
          </>
        )}
      </Dialog>
    </div>
  );
}
