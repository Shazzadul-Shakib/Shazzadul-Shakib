'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import { errorMessage, fieldErrors, type FieldErrors } from '@/lib/apiErrors';

const empty = { name: '', email: '', message: '' };

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
] as const;

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);

  const bind = (name: keyof typeof empty) => ({
    name,
    value: form[name],
    required: true,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: '' }));
    },
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        const next = fieldErrors(data.error);
        if (Object.keys(next).length) {
          setErrors(next);
          toast.error('Please fix the highlighted fields.');
          return;
        }
        throw new Error(errorMessage(data.error, 'Failed to send'));
      }
      toast.success("Message sent successfully! I'll get back to you soon.");
      setForm(empty);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className='panel flex flex-col gap-4 p-5 sm:p-7'>
      <div className='grid gap-4 sm:grid-cols-2'>
        {fields.map(({ name, label, type, autoComplete }) => (
          <Field key={name} label={label} error={errors[name]}>
            {(props) => <input {...props} {...bind(name)} type={type} autoComplete={autoComplete} />}
          </Field>
        ))}
      </div>
      <Field label='Message' error={errors.message} hint={`${form.message.length} / 2000`}>
        {(props) => <textarea {...props} {...bind('message')} rows={6} maxLength={2000} className='field resize-y' />}
      </Field>
      <Button type='submit' size='lg' loading={loading} className='sm:self-start'>
        {loading ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  );
}
