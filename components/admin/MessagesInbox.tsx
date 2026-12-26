'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { HiArrowLeft, HiArrowUturnLeft } from 'react-icons/hi2';
import Button, { buttonStyles } from '@/components/ui/Button';
import CopyButton from '@/components/ui/CopyButton';
import EmptyState from '@/components/ui/EmptyState';
import { Chips, Pagination, SearchInput, Select } from '@/components/ui/Filters';
import { useListQuery } from '@/lib/useListQuery';
import { cn, formatDate } from '@/lib/utils';
import DeleteButton from './DeleteButton';

export interface InboxMessage {
  _id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

const time = (m: InboxMessage) => new Date(m.createdAt).getTime();

export default function MessagesInbox({ messages }: { messages: InboxMessage[] }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = messages.find((m) => m._id === selectedId);
  const list = useListQuery(messages, {
    text: (m) => `${m.name} ${m.email} ${m.message}`,
    filters: { status: (m, v) => (v === 'read') === m.isRead },
    sorts: { newest: (a, b) => time(b) - time(a), oldest: (a, b) => time(a) - time(b) },
    pageSize: 10,
  });
  const unread = messages.filter((m) => !m.isRead).length;

  const setRead = async (id: string, isRead: boolean) => {
    const res = await fetch(`/api/messages/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isRead }),
    });
    if (!res.ok) return void toast.error('Failed to update read status');
    router.refresh();
  };

  const open = (m: InboxMessage) => {
    setSelectedId(m._id);
    if (!m.isRead) void setRead(m._id, true);
  };

  return (
    <div className='flex flex-col gap-4'>
      <Chips
        label='Status'
        value={list.values.status}
        onChange={(v) => list.setValue('status', v)}
        options={[
          { value: '', label: 'All', count: messages.length },
          { value: 'unread', label: 'Unread', count: unread },
          { value: 'read', label: 'Read', count: messages.length - unread },
        ]}
      />
      <div className='flex flex-wrap gap-3'>
        <SearchInput label='Search messages' value={list.search} onChange={list.setSearch} />
        <Select
          label='Sort'
          value={list.sort}
          onChange={list.setSort}
          options={[
            { value: 'newest', label: 'Newest' },
            { value: 'oldest', label: 'Oldest' },
          ]}
        />
      </div>

      <div className='grid items-start gap-4 lg:grid-cols-[22rem_1fr]'>
        <div className={cn('flex-col gap-3 lg:flex', selected ? 'hidden' : 'flex')}>
          {list.total ? (
            <ul className='panel divide-y divide-line overflow-hidden'>
              {list.results.map((m) => (
                <li key={m._id}>
                  <button
                    type='button'
                    onClick={() => open(m)}
                    aria-current={m._id === selectedId || undefined}
                    className='w-full p-4 text-left hover:bg-raised aria-[current]:bg-accent/15'
                  >
                    <span className='flex items-center gap-2'>
                      {!m.isRead && <span className='h-2 w-2 shrink-0 rounded-full bg-cyan' aria-label='Unread' />}
                      <span className={cn('flex-1 truncate', !m.isRead && 'font-semibold')}>{m.name}</span>
                      <span className='shrink-0 text-xs text-muted'>{formatDate(m.createdAt)}</span>
                    </span>
                    <span className='mt-1 line-clamp-2 text-sm text-muted'>{m.message}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title={messages.length ? 'No matching messages' : 'No messages yet'} />
          )}
          <Pagination page={list.page} pages={list.pages} onChange={list.setPage} />
        </div>

        <div className={cn('lg:block', selected ? 'block' : 'hidden')}>
          {selected ? (
            <article className='panel p-5 sm:p-7'>
              <button type='button' className='link mb-4 lg:hidden' onClick={() => setSelectedId(null)}>
                <HiArrowLeft aria-hidden /> Back to inbox
              </button>
              <div className='flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4'>
                <div className='min-w-0'>
                  <h2 className='text-xl font-semibold'>{selected.name}</h2>
                  <p className='break-all font-mono text-sm text-cyan'>{selected.email}</p>
                  <p className='text-xs text-muted'>{formatDate(selected.createdAt)}</p>
                </div>
                <DeleteButton endpoint={`/api/messages/${selected._id}`} noun='Message' name={`message from ${selected.name}`} />
              </div>
              <p className='whitespace-pre-wrap py-6 leading-relaxed [overflow-wrap:anywhere]'>{selected.message}</p>
              <div className='flex flex-wrap gap-3'>
                <a href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: your message')}`} className={buttonStyles('primary', 'sm')}>
                  <HiArrowUturnLeft aria-hidden /> Reply
                </a>
                <CopyButton value={selected.email} label='Copy email' />
                <Button variant='ghost' size='sm' onClick={() => setRead(selected._id, !selected.isRead)}>
                  Mark as {selected.isRead ? 'unread' : 'read'}
                </Button>
              </div>
            </article>
          ) : (
            <EmptyState title='Select a message'>Its full text and reply actions appear here.</EmptyState>
          )}
        </div>
      </div>
    </div>
  );
}
