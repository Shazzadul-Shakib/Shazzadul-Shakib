'use client';
import EmptyState from '@/components/ui/EmptyState';
import { Chips, Pagination, SearchInput, Select } from '@/components/ui/Filters';
import { useListQuery } from '@/lib/useListQuery';
import type { BlogSummary } from '@/lib/types';
import PostList from './PostList';

const time = (p: BlogSummary) => new Date(p.createdAt).getTime();

export default function BlogExplorer({ posts, initialTag = '' }: { posts: BlogSummary[]; initialTag?: string }) {
  const list = useListQuery(posts, {
    text: (p) => `${p.title} ${p.excerpt} ${p.tags.join(' ')}`,
    filters: { tag: (p, v) => p.tags.includes(v) },
    sorts: { newest: (a, b) => time(b) - time(a), oldest: (a, b) => time(a) - time(b) },
    initial: { tag: initialTag },
    pageSize: 6,
  });
  const tags = [...new Set(posts.flatMap((p) => p.tags))];

  if (!posts.length) {
    return <EmptyState title='No posts yet'>Tutorials and notes will be published here.</EmptyState>;
  }

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-wrap gap-3'>
        <SearchInput label='Search posts' value={list.search} onChange={list.setSearch} />
        <Select
          label='Sort posts'
          value={list.sort}
          onChange={list.setSort}
          options={[
            { value: 'newest', label: 'Newest first' },
            { value: 'oldest', label: 'Oldest first' },
          ]}
        />
      </div>
      <Chips
        label='Filter by tag'
        value={list.values.tag}
        onChange={(v) => list.setValue('tag', v)}
        options={[{ value: '', label: 'All' }, ...tags.map((t) => ({ value: t, label: t }))]}
      />
      {list.total ? (
        <PostList posts={list.results} headingLevel='h2' />
      ) : (
        <EmptyState title='No matching posts'>
          <button type='button' className='link' onClick={list.reset}>
            Clear filters
          </button>
        </EmptyState>
      )}
      <Pagination page={list.page} pages={list.pages} onChange={list.setPage} />
    </div>
  );
}
