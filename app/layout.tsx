import type { Metadata } from 'next';
import { sans, mono } from '@/app/ui/font';
import './globals.css';
import Spotlight from '@/components/ui/Spotlight';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: {
    default: 'Shazzadul Islam Shakib — Full Stack Developer',
    template: '%s | Shazzadul Islam Shakib',
  },
  description:
    'Full Stack Developer specializing in MERN stack and PostgreSQL. Building scalable, secure, and high-performing web applications.',
  keywords: [
    'Full Stack Developer',
    'MERN Stack',
    'React',
    'Next.js',
    'Node.js',
  ],
  authors: [{ name: 'Shazzadul Islam Shakib' }],
  openGraph: {
    type: 'website',
    title: 'Shazzadul Islam Shakib — Full Stack Developer',
    description:
      'Full Stack Developer specializing in MERN stack and PostgreSQL.',
    siteName: 'Shazzadul Islam Shakib Portfolio',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' className={`${sans.variable} ${mono.variable}`}>
      <body>
        <div className='backdrop' aria-hidden />
        <Spotlight />
        {children}
        <Toaster
          position='top-center'
          toastOptions={{
            duration: 4000,
            style: {
              background: '#181c33',
              color: '#eef0ff',
              border: '1px solid rgb(150 160 255 / 0.3)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#3fe0d0', secondary: '#070914' },
            },
            error: { iconTheme: { primary: '#ff8ea0', secondary: '#070914' } },
          }}
        />
      </body>
    </html>
  );
}
