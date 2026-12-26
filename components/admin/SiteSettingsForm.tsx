'use client';
import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { FaUpload, FaFilePdf } from 'react-icons/fa';
import Field from '@/components/ui/Field';
import { uploadResumeToCloudinary, ImageUploadError } from '@/lib/uploadImage';

export default function SiteSettingsForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeUrl, setResumeUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/settings');
        const data = await res.json();
        setResumeUrl(data.settings?.resumeUrl || '');
      } catch {
        toast.error('Failed to load settings');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadResumeToCloudinary(file);
      setResumeUrl(url);
      toast.success('Resume uploaded. Click Save to publish it.');
    } catch (err) {
      toast.error(
        err instanceof ImageUploadError
          ? err.message
          : 'Upload failed. Please try again.',
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeUrl: resumeUrl.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        const message =
          data?.error?.fieldErrors?.resumeUrl?.[0] ||
          data?.error?.formErrors?.[0] ||
          'Failed to save';
        setError(message);
        toast.error(message);
        return;
      }
      toast.success('Resume link updated');
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className='panel h-48 max-w-xl animate-pulse' aria-label='Loading settings' />;
  }

  return (
    <form onSubmit={handleSubmit} className='panel flex max-w-xl flex-col gap-4 p-6'>
      <Field label='Resume link' error={error} hint='Used by the resume buttons across the site.'>
        {(props) => (
          <input
            {...props}
            type='url'
            placeholder='Paste a link (Google Drive, Cloudinary, etc.)'
            value={resumeUrl}
            onChange={(e) => {
              setError('');
              setResumeUrl(e.target.value);
            }}
          />
        )}
      </Field>

      <div className='flex flex-wrap items-center gap-3'>
        <Button type='button' variant='secondary' loading={uploading} onClick={() => fileInputRef.current?.click()}>
          {!uploading && <FaUpload aria-hidden />}
          {uploading ? 'Uploading…' : resumeUrl ? 'Replace PDF' : 'Upload PDF'}
        </Button>
        {resumeUrl && (
          <a href={resumeUrl} target='_blank' rel='noopener noreferrer' className='link'>
            <FaFilePdf aria-hidden /> Open current resume
          </a>
        )}
        <input
          ref={fileInputRef}
          type='file'
          accept='application/pdf'
          hidden
          onChange={(e) => {
            void handleFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      <Button type='submit' loading={saving} className='self-start'>
        Save
      </Button>
    </form>
  );
}
