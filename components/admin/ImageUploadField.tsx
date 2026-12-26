'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { FaUpload } from 'react-icons/fa';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import { isImageSrc } from '@/lib/utils';
import { uploadImageToCloudinary, ImageUploadError } from '@/lib/uploadImage';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  error?: string;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  error,
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImageToCloudinary(file);
      onChange(url);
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

  return (
    <Field label={label} error={error}>
      {(props) => (
        <div className='flex flex-col gap-2'>
          {isImageSrc(value) && (
            <div className='relative aspect-[16/9] w-full max-w-xs overflow-hidden rounded-md border border-line'>
              <Image src={value} alt='Preview' fill sizes='320px' className='object-cover' />
            </div>
          )}
          <Button
            type='button'
            variant='secondary'
            loading={uploading}
            onClick={() => fileInputRef.current?.click()}
            className='self-start'
          >
            {!uploading && <FaUpload aria-hidden />}
            {uploading ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
          </Button>
          <input
            ref={fileInputRef}
            type='file'
            accept='image/*'
            hidden
            onChange={(e) => {
              void handleFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <input
            {...props}
            type='url'
            placeholder='Or paste an image URL'
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      )}
    </Field>
  );
}
