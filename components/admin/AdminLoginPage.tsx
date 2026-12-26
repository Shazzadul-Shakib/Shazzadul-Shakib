'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import Field from '@/components/ui/Field';
import { HiEye, HiEyeSlash } from 'react-icons/hi2';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const change = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await signIn('credentials', {
      email: form.email,
      password: form.password,
      redirect: false,
    });
    setLoading(false);
    if (result?.error) {
      setError('Invalid email or password. Please try again.');
      return;
    }

    router.push('/admin/dashboard');
  };

  return (
    <main className='flex min-h-screen items-center justify-center px-5 py-10'>
      <div className='rise w-full max-w-sm'>
        <Image src='/logoW.png' width={40} height={40} alt='' className='mb-6' />
        <h1 className='text-3xl font-semibold tracking-tight'>Admin sign in</h1>
        <p className='mt-2 text-sm text-muted'>Restricted to the portfolio owner.</p>

        <form onSubmit={submit} className='mt-8 flex flex-col gap-4'>
          {error && (
            <p role='alert' className='rounded-md border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-sm text-danger'>
              {error}
            </p>
          )}
          <Field label='Email'>
            {(props) => (
              <input {...props} type='email' name='email' autoComplete='email' value={form.email} onChange={change} required />
            )}
          </Field>
          <Field label='Password'>
            {(props) => (
              <div className='relative'>
                <input
                  {...props}
                  className='field pr-12'
                  type={showPw ? 'text' : 'password'}
                  name='password'
                  autoComplete='current-password'
                  value={form.password}
                  onChange={change}
                  required
                />
                <button
                  type='button'
                  onClick={() => setShowPw(!showPw)}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  className='icon-btn absolute right-0 top-0'
                >
                  {showPw ? <HiEyeSlash size={18} /> : <HiEye size={18} />}
                </button>
              </div>
            )}
          </Field>
          <Button type='submit' size='lg' loading={loading} className='mt-2'>
            {loading ? 'Signing in…' : 'Sign in'}
          </Button>
        </form>
      </div>
    </main>
  );
}
