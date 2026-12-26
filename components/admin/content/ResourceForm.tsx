'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import ImageUploadField from '@/components/admin/ImageUploadField';
import { previews } from './previews';
import { errorMessage, fieldErrors, type FieldErrors } from '@/lib/apiErrors';
import { cn } from '@/lib/utils';
import { toPayload, toValues, type FieldSpec, type Item, type Resource, type ResourceKey } from './resources';

interface ResourceFormProps {
  resourceKey: ResourceKey;
  resource: Resource;
  item?: Item;
  siblings: Item[];
  onSaved: () => void;
  onCancel: () => void;
}

/** Remount (via `key`) to switch between items; state initialises from `item`. */
export default function ResourceForm({ resourceKey, resource, item, siblings, onSaved, onCancel }: ResourceFormProps) {
  const [values, setValues] = useState(() => toValues(resource.fields, item));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  // Shown inline because a toast would sit behind the modal dialog.
  const [formError, setFormError] = useState('');

  const set = (name: string, value: string | boolean) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    setFormError('');
    try {
      const res = await fetch(`/api/portfolio/${resourceKey}${item ? `/${item._id}` : ''}`, {
        method: item ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toPayload(resource.fields, values)),
      });
      const data = await res.json();
      if (!res.ok) {
        const next = fieldErrors(data?.error);
        setErrors(next);
        setFormError(Object.keys(next).length ? 'Please fix the highlighted fields.' : errorMessage(data?.error));
        return;
      }
      toast.success(item ? 'Updated' : 'Created');
      onSaved();
    } catch {
      setFormError('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const control = ({ name, label, type = 'text', options, optional }: FieldSpec) => {
    const value = String(values[name]);

    if (type === 'image') {
      return <ImageUploadField label={label} value={value} error={errors[name]} onChange={(url) => set(name, url)} />;
    }
    if (type === 'checkbox') {
      return (
        <label className='flex items-center gap-3 text-sm'>
          <input type='checkbox' className='h-4 w-4 accent-accent' checked={Boolean(values[name])} onChange={(e) => set(name, e.target.checked)} />
          {label}
        </label>
      );
    }
    return (
      <Field label={optional ? `${label} (optional)` : label} error={errors[name]}>
        {(props) => {
          const shared = {
            ...props,
            value,
            required: !optional && type !== 'number',
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
              set(name, e.target.value),
          };
          if (type === 'select') {
            return (
              <select {...shared}>
                {options?.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            );
          }
          if (type === 'textarea' || type === 'lines') return <textarea {...shared} rows={5} />;
          return <input {...shared} type={type === 'number' ? 'number' : 'text'} min={type === 'number' ? 0 : undefined} />;
        }}
      </Field>
    );
  };

  const draft = { ...toPayload(resource.fields, values), _id: item?._id ?? 'new' } as Item;

  return (
    <div className='grid items-start gap-6 lg:grid-cols-2'>
    <form onSubmit={submit} className='grid grid-cols-2 gap-4'>
      {resource.note && <p className='col-span-2 text-sm text-muted'>{resource.note}</p>}
      {resource.fields.map((field) => (
        <div key={field.name} className={cn(field.half ? 'col-span-2 sm:col-span-1' : 'col-span-2')}>
          {control(field)}
        </div>
      ))}
      {formError && (
        <p role='alert' className='col-span-2 text-sm text-danger'>
          {formError}
        </p>
      )}
      <div className='col-span-2 flex justify-end gap-3 pt-2'>
        <Button type='button' variant='ghost' onClick={onCancel}>
          Cancel
        </Button>
        <Button type='submit' loading={saving}>
          {item ? 'Save changes' : `Add ${resource.noun}`}
        </Button>
      </div>
    </form>
      <aside className='flex flex-col gap-2 lg:sticky lg:top-0'>
        <p className='text-sm font-medium text-muted'>Live preview</p>
        {previews[resourceKey](draft, siblings)}
      </aside>
    </div>
  );
}
