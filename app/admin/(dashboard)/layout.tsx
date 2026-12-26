import { SessionProvider } from 'next-auth/react';
import DashboardSidebar from '@/components/admin/DashboardSidebar';
import { connectDB } from '@/lib/db';
import Message from '@/models/Message';

export const dynamic = 'force-dynamic';

async function getUnread() {
  try {
    await connectDB();
    return await Message.countDocuments({ isRead: false });
  } catch {
    return 0;
  }
}

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className='flex min-h-screen flex-col lg:flex-row'>
        <DashboardSidebar unread={await getUnread()} />
        <main className='min-w-0 flex-1 p-4 sm:p-8'>
          <div className='mx-auto max-w-6xl'>{children}</div>
        </main>
      </div>
    </SessionProvider>
  );
}
