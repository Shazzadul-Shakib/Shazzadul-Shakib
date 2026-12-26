import type { Metadata } from 'next';
import PageHeader from '@/components/admin/PageHeader';
import ContentManager from '@/components/admin/content/ContentManager';

export const metadata: Metadata = { title: 'Portfolio content' };

export default function Page() {
  return (
    <>
      <PageHeader title='Portfolio content' description='Skills, projects, experiences and the dev card.' />
      <ContentManager />
    </>
  );
}
