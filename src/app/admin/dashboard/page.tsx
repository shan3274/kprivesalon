import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import LogoutButton from './LogoutButton';

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-[#fdf8ef]">
      {/* Header */}
      <header className="border-b border-[#e6dccb] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-2xl font-bold text-[#1f1a17] truncate">K Privé Admin</h1>
              <p className="text-xs sm:text-sm text-[#5f574f] truncate">{user.email}</p>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Bookings Card */}
          <div className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#1f1a17]">Bookings</h2>
              <span className="rounded-full bg-[#c19a4a]/10 px-3 py-1 text-xs font-semibold text-[#c19a4a]">
                New
              </span>
            </div>
            <p className="text-sm text-[#5f574f] mb-4">
              Manage appointment requests and reservations
            </p>
            <a
              href="/admin/bookings"
              className="inline-flex items-center text-sm font-semibold text-[#c19a4a] hover:text-[#a8874a]"
            >
              View Bookings →
            </a>
          </div>

          {/* Contact Inquiries Card */}
          <div className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#1f1a17]">Inquiries</h2>
              <span className="rounded-full bg-[#c19a4a]/10 px-3 py-1 text-xs font-semibold text-[#c19a4a]">
                New
              </span>
            </div>
            <p className="text-sm text-[#5f574f] mb-4">
              Review and respond to contact form submissions
            </p>
            <a
              href="/admin/inquiries"
              className="inline-flex items-center text-sm font-semibold text-[#c19a4a] hover:text-[#a8874a]"
            >
              View Inquiries →
            </a>
          </div>

          {/* Analytics Card */}
          <div className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#1f1a17]">Analytics</h2>
            </div>
            <p className="text-sm text-[#5f574f] mb-4">
              View website statistics and insights
            </p>
            <a
              href="/admin/analytics"
              className="inline-flex items-center text-sm font-semibold text-[#c19a4a] hover:text-[#a8874a]"
            >
              View Analytics →
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
