import { redirect } from 'next/navigation';
import { isAuthed } from '../../lib/auth';
import AdminDashboard from './client';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  if (!await isAuthed()) redirect('/admin/login');
  return <AdminDashboard />;
}
