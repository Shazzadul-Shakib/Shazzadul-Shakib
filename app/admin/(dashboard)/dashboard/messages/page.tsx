import type { Metadata } from 'next';
import { connectDB } from '@/lib/db';
import Message from '@/models/Message';
import PageHeader from '@/components/admin/PageHeader';
import MessagesInbox, { type InboxMessage } from '@/components/admin/MessagesInbox';

export const metadata: Metadata = { title: 'Messages' };
export const dynamic = 'force-dynamic';

async function getMessages(): Promise<InboxMessage[]> {
  try {
    await connectDB();
    const messages = await Message.find({}).sort({ createdAt: -1 }).select('name email message isRead createdAt').lean();
    return JSON.parse(JSON.stringify(messages));
  } catch {
    return [];
  }
}

export default async function AdminMessagesPage() {
  return (
    <>
      <PageHeader title='Messages' description='Contact form submissions from your portfolio.' />
      <MessagesInbox messages={await getMessages()} />
    </>
  );
}
