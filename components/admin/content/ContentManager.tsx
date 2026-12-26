'use client';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { HiEye, HiEyeSlash, HiPencil, HiPlus, HiTrash } from 'react-icons/hi2';
import Button from '@/components/ui/Button';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Dialog from '@/components/ui/Dialog';
import EmptyState from '@/components/ui/EmptyState';
import { Chips, SearchInput, Select } from '@/components/ui/Filters';
import StatusPill from '@/components/admin/StatusPill';
import { useListQuery } from '@/lib/useListQuery';
import ResourceForm from './ResourceForm';
import { resources, toPayload, toValues, type Item, type ResourceKey } from './resources';

const tabs = Object.keys(resources) as ResourceKey[];

export default function ContentManager() {
  const [tab, setTab] = useState<ResourceKey>('skills');
  const [items, setItems] = useState<Item[] | null>(null);
  /** `'new'` opens an empty form, an item opens it for editing. */
  const [editing, setEditing] = useState<Item | 'new' | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Item | null>(null);
  const [deleting, setDeleting] = useState(false);
  const resource = resources[tab];

  const load = useCallback(async (target: ResourceKey, isStale: () => boolean = () => false) => {
    try {
      const res = await fetch(`/api/portfolio/${target}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (!isStale()) setItems(data.items || []);
    } catch {
      if (isStale()) return;
      setItems([]);
      toast.error(`Failed to load ${resources[target].label.toLowerCase()}`);
    }
  }, []);

  useEffect(() => {
    let stale = false;
    setItems(null);
    void load(tab, () => stale);
    return () => {
      stale = true;
    };
  }, [tab, load]);

  const toggleVisible = async (item: Item) => {
    const values = { ...toValues(resource.fields, item), visible: !item.visible };
    const res = await fetch(`/api/portfolio/${tab}/${item._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toPayload(resource.fields, values)),
    });
    if (!res.ok) return void toast.error('Failed to update visibility');
    await load(tab);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/portfolio/${tab}/${deleteTarget._id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Deleted');
      setDeleteTarget(null);
      await load(tab);
    } catch {
      toast.error('Failed to delete item');
    } finally {
      setDeleting(false);
    }
  };

  const categories = tab === 'skills';
  const list = useListQuery(items ?? [], {
    text: (i) => `${resource.title(i)} ${resource.summary(i)}`,
    filters: {
      category: (i, v) => i.category === v,
      featured: (i, v) => Boolean(i.featured) === (v === 'yes'),
    },
    sorts: {
      order: (a, b) => (a.order ?? 0) - (b.order ?? 0),
      name: (a, b) => resource.title(a).localeCompare(resource.title(b)),
    },
  });

  return (
    <div className='flex flex-col gap-4'>
      <Chips
        label='Content type'
        value={tab}
        onChange={(key) => {
          setTab(key as ResourceKey);
          setItems(null);
          list.reset();
        }}
        options={tabs.map((key) => ({ value: key, label: resources[key].label }))}
      />

      <div className='flex flex-wrap gap-3'>
        <SearchInput label={`Search ${resource.label.toLowerCase()}`} value={list.search} onChange={list.setSearch} />
        {categories && (
          <Select
            label='Category'
            value={list.values.category ?? ''}
            onChange={(v) => list.setValue('category', v)}
            options={[{ value: '', label: 'All categories' }, ...['Frontend', 'Backend', 'Tools'].map((v) => ({ value: v, label: v }))]}
          />
        )}
        {tab === 'projects' && (
          <Select
            label='Featured'
            value={list.values.featured ?? ''}
            onChange={(v) => list.setValue('featured', v)}
            options={[
              { value: '', label: 'All projects' },
              { value: 'yes', label: 'Featured' },
              { value: 'no', label: 'Not featured' },
            ]}
          />
        )}
        <Select
          label='Sort'
          value={list.sort}
          onChange={list.setSort}
          options={[
            { value: 'order', label: 'Display order' },
            { value: 'name', label: 'Name A–Z' },
          ]}
        />
        <Button onClick={() => setEditing('new')}>
          <HiPlus aria-hidden /> Add {resource.noun}
        </Button>
      </div>

      {!items ? (
        <div className='panel h-48 animate-pulse' aria-label='Loading' />
      ) : !list.total ? (
        <EmptyState title={items.length ? 'No matches' : `No ${resource.label.toLowerCase()} yet`} />
      ) : (
        <ul className='grid gap-3 md:grid-cols-2 xl:grid-cols-3'>
          {list.results.map((item) => (
            <li key={item._id} className='panel spot flex flex-col gap-3 p-4'>
              <div className='flex items-start gap-3'>
                <div className='min-w-0 flex-1'>
                  <p className='truncate font-medium'>{resource.title(item)}</p>
                  <p className='line-clamp-2 text-sm text-muted'>{resource.summary(item)}</p>
                </div>
                <span className='tag' title='Display order'>
                  #{item.order ?? 0}
                </span>
              </div>
              <div className='mt-auto flex items-center justify-between gap-2 border-t border-line pt-2'>
                <span>
                  {tab === 'projects' && item.featured && <StatusPill active>Featured</StatusPill>}
                  {tab === 'devInfo' && <StatusPill active={item.visible}>{item.visible ? 'Visible' : 'Hidden'}</StatusPill>}
                </span>
                <span className='flex'>
                  {tab === 'devInfo' && (
                    <button
                      type='button'
                      onClick={() => toggleVisible(item)}
                      className='icon-btn'
                      aria-label={`${item.visible ? 'Hide' : 'Show'} ${resource.title(item)}`}
                      title={item.visible ? 'Hide' : 'Show'}
                    >
                      {item.visible ? <HiEyeSlash size={16} /> : <HiEye size={16} />}
                    </button>
                  )}
                  <button type='button' onClick={() => setEditing(item)} className='icon-btn' aria-label={`Edit ${resource.title(item)}`} title='Edit'>
                    <HiPencil size={16} />
                  </button>
                  <button type='button' onClick={() => setDeleteTarget(item)} className='icon-btn hover:text-danger' aria-label={`Delete ${resource.title(item)}`} title='Delete'>
                    <HiTrash size={16} />
                  </button>
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={`${editing === 'new' ? 'Add' : 'Edit'} ${resource.noun}`}
        size='xl'
      >
        {editing && (
          <ResourceForm
            key={editing === 'new' ? 'new' : editing._id}
            resourceKey={tab}
            resource={resource}
            item={editing === 'new' ? undefined : editing}
            siblings={items ?? []}
            onCancel={() => setEditing(null)}
            onSaved={() => {
              setEditing(null);
              void load(tab);
            }}
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={deleteTarget !== null}
        title={`Delete ${resource.noun}`}
        loading={deleting}
        onConfirm={confirmDelete}
        onClose={() => setDeleteTarget(null)}
      >
        Delete <span className='font-medium text-fg'>{deleteTarget && resource.title(deleteTarget)}</span>? This cannot be
        undone.
      </ConfirmDialog>
    </div>
  );
}
