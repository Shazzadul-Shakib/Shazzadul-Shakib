import type { Metadata } from 'next';
import PageHeader from '@/components/admin/PageHeader';
import SiteSettingsForm from '@/components/admin/SiteSettingsForm';

export const metadata: Metadata = { title: 'Site settings' };

export default function Page() {
  return (
    <>
      <PageHeader title='Site settings' description='Site-wide links, like your resume.' />
      <SiteSettingsForm />
    </>
  );
}
