'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import { errorMessage } from '@/lib/apiErrors';
import ImageUploadField from '@/components/admin/ImageUploadField';
import toast from 'react-hot-toast';
import { isImageSrc, readingTime, slugify } from '@/lib/utils';
import Article from '@/components/blog/Article';
import { Chips } from '@/components/ui/Filters';

const RichTextEditor = dynamic(() => import('./RichTextEditor'), {
  ssr: false,
});

interface BlogFormProps {
  initialData?: {
    _id?: string;
    title?: string;
    slug?: string;
    excerpt?: string;
    content?: string;
    tags?: string[];
    coverImage?: string;
    published?: boolean;
    createdAt?: string;
  };
  mode: 'create' | 'edit';
}

export default function BlogForm({ initialData, mode }: BlogFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState('write');
  const [form, setForm] = useState({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    excerpt: initialData?.excerpt || '',
    content: initialData?.content || '',
    tags: initialData?.tags?.join(', ') || '',
    coverImage: initialData?.coverImage || '',
    published: initialData?.published ?? false,
  });

  // Auto-generate slug from title in create mode
  useEffect(() => {
    if (mode === 'create' && form.title) {
      setForm((prev) => ({ ...prev, slug: slugify(form.title) }));
    }
  }, [form.title, mode]);

  const change = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const toggle = (name: string, value: boolean) =>
    setForm((prev) => ({ ...prev, [name]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        tags: form.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
      };

      const url =
        mode === 'edit' ? `/api/blogs/${initialData?._id}` : '/api/blogs';
      const method = mode === 'edit' ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(errorMessage(data.error));

      toast.success(mode === 'create' ? 'Blog created!' : 'Blog updated!');
      router.push('/admin/dashboard/blogs');
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const submitLabel =
    mode === 'create'
      ? form.published ? 'Publish post' : 'Save draft'
      : form.published ? 'Update and publish' : 'Save as draft';

  return (
    <form onSubmit={handleSubmit} className='grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]'>
      <div className='flex min-w-0 flex-col gap-5'>
        <Field label='Title'>
          {(props) => <input {...props} name='title' value={form.title} onChange={change} required />}
        </Field>
        <Field label='Excerpt' hint='Shown in the post list and search results.'>
          {(props) => <textarea {...props} name='excerpt' rows={3} value={form.excerpt} onChange={change} required />}
        </Field>
        <div className='flex flex-col gap-3'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <Chips
              label='Editor mode'
              value={view}
              onChange={setView}
              options={[
                { value: 'write', label: 'Write' },
                { value: 'preview', label: 'Preview' },
              ]}
            />
            <p className='font-mono text-xs text-muted'>
              {form.content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length} words ·{' '}
              {readingTime(form.content)} min read
            </p>
          </div>
          {/* Kept mounted so undo history survives a preview. */}
          <div hidden={view !== 'write'}>
            <RichTextEditor content={form.content} onChange={(c) => setForm((prev) => ({ ...prev, content: c }))} />
          </div>
          {view === 'preview' && (
            <div className='panel p-5 sm:p-8'>
              <Article
                post={{
                  ...form,
                  tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
                  coverImage: isImageSrc(form.coverImage) ? form.coverImage : '',
                  createdAt: initialData?.createdAt,
                }}
              />
            </div>
          )}
        </div>
      </div>

      <div className='panel flex flex-col gap-5 p-5 xl:sticky xl:top-8'>
        <label className='flex cursor-pointer items-start gap-3'>
          <input
            type='checkbox'
            role='switch'
            checked={form.published}
            onChange={(e) => toggle('published', e.target.checked)}
            className='mt-1 h-4 w-4 accent-accent'
          />
          <span>
            <span className='block text-sm font-medium'>{form.published ? 'Published' : 'Draft'}</span>
            <span className='block text-xs text-muted'>
              {form.published ? 'Public and visible to visitors.' : 'Hidden from public view.'}
            </span>
          </span>
        </label>
        <Field label='Slug' hint={`/blog/${form.slug || 'slug'}`}>
          {(props) => <input {...props} name='slug' value={form.slug} onChange={change} required />}
        </Field>
        <Field label='Tags' hint='Comma separated.'>
          {(props) => <input {...props} name='tags' value={form.tags} onChange={change} required />}
        </Field>
        <ImageUploadField
          label='Cover image'
          value={form.coverImage}
          onChange={(url) => setForm((prev) => ({ ...prev, coverImage: url }))}
        />
        <div className='flex flex-col gap-2 border-t border-line pt-4'>
          <Button type='submit' loading={loading}>
            {submitLabel}
          </Button>
          <Button type='button' variant='ghost' onClick={() => router.back()}>
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
