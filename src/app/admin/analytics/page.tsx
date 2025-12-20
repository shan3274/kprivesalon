import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '../dashboard/LogoutButton';

export default async function AdminAnalyticsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  // Fetch all data for analytics
  const [
    { data: bookings, error: bookingsError },
    { data: inquiries, error: inquiriesError }
  ] = await Promise.all([
    supabase.from('bookings').select('*'),
    supabase.from('contact_inquiries').select('*')
  ]);

  // Calculate stats
  const totalBookings = bookings?.length || 0;
  const pendingBookings = bookings?.filter(b => b.status === 'pending').length || 0;
  const confirmedBookings = bookings?.filter(b => b.status === 'confirmed').length || 0;
  const cancelledBookings = bookings?.filter(b => b.status === 'cancelled').length || 0;

  const totalInquiries = inquiries?.length || 0;
  const newInquiries = inquiries?.filter(i => i.status === 'new').length || 0;
  const contactedInquiries = inquiries?.filter(i => i.status === 'contacted').length || 0;
  const resolvedInquiries = inquiries?.filter(i => i.status === 'resolved').length || 0;

  // Location breakdown
  const locationStats = bookings?.reduce((acc, booking) => {
    const location = booking.location;
    acc[location] = (acc[location] || 0) + 1;
    return acc;
  }, {} as Record<string, number>) || {};

  // Recent activity (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentBookings = bookings?.filter(b => 
    new Date(b.created_at) >= sevenDaysAgo
  ).length || 0;
  const recentInquiries = inquiries?.filter(i => 
    new Date(i.created_at) >= sevenDaysAgo
  ).length || 0;

  return (
    <div className="min-h-screen bg-[#fdf8ef]">
      {/* Header */}
      <header className="border-b border-[#e6dccb] bg-white sticky top-0 z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
              <Link 
                href="/admin/dashboard"
                className="text-xs sm:text-sm text-[#5f574f] hover:text-[#c19a4a] whitespace-nowrap"
              >
                ← Back
              </Link>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-2xl font-bold text-[#1f1a17]">Analytics</h1>
                <p className="text-xs sm:text-sm text-[#5f574f] hidden sm:block">Overview of your metrics</p>
              </div>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-4 sm:py-8 space-y-6 sm:space-y-8">
        {/* Overview Stats */}
        <section>
          <h2 className="text-lg font-semibold text-[#1f1a17] mb-4">Overview</h2>
          <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#e8d9c0] bg-white p-4 sm:p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2">
                Total Bookings
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-[#1f1a17]">{totalBookings}</p>
              <p className="text-xs text-[#5f574f] mt-2">
                {recentBookings} in last 7 days
              </p>
            </div>

            <div className="rounded-2xl border border-[#e8d9c0] bg-white p-4 sm:p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2">
                Total Inquiries
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-[#1f1a17]">{totalInquiries}</p>
              <p className="text-xs text-[#5f574f] mt-2">
                {recentInquiries} in last 7 days
              </p>
            </div>

            <div className="rounded-2xl border border-[#e8d9c0] bg-white p-4 sm:p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2">
                Pending Bookings
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-yellow-600">{pendingBookings}</p>
              <p className="text-xs text-[#5f574f] mt-2">
                Require attention
              </p>
            </div>

            <div className="rounded-2xl border border-[#e8d9c0] bg-white p-4 sm:p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2">
                New Inquiries
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-blue-600">{newInquiries}</p>
              <p className="text-xs text-[#5f574f] mt-2">
                Not yet contacted
              </p>
            </div>
          </div>
        </section>

        {/* Bookings Breakdown */}
        <section>
          <h2 className="text-lg font-semibold text-[#1f1a17] mb-4">Bookings Breakdown</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-yellow-800">Pending</p>
                <span className="text-2xl font-bold text-yellow-600">{pendingBookings}</span>
              </div>
              <div className="h-2 bg-yellow-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-yellow-500"
                  style={{ width: `${totalBookings ? (pendingBookings / totalBookings) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-green-800">Confirmed</p>
                <span className="text-2xl font-bold text-green-600">{confirmedBookings}</span>
              </div>
              <div className="h-2 bg-green-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500"
                  style={{ width: `${totalBookings ? (confirmedBookings / totalBookings) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-red-800">Cancelled</p>
                <span className="text-2xl font-bold text-red-600">{cancelledBookings}</span>
              </div>
              <div className="h-2 bg-red-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-red-500"
                  style={{ width: `${totalBookings ? (cancelledBookings / totalBookings) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Inquiries Breakdown */}
        <section>
          <h2 className="text-lg font-semibold text-[#1f1a17] mb-4">Inquiries Breakdown</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-blue-800">New</p>
                <span className="text-2xl font-bold text-blue-600">{newInquiries}</span>
              </div>
              <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500"
                  style={{ width: `${totalInquiries ? (newInquiries / totalInquiries) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-yellow-800">Contacted</p>
                <span className="text-2xl font-bold text-yellow-600">{contactedInquiries}</span>
              </div>
              <div className="h-2 bg-yellow-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-yellow-500"
                  style={{ width: `${totalInquiries ? (contactedInquiries / totalInquiries) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-green-800">Resolved</p>
                <span className="text-2xl font-bold text-green-600">{resolvedInquiries}</span>
              </div>
              <div className="h-2 bg-green-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-green-500"
                  style={{ width: `${totalInquiries ? (resolvedInquiries / totalInquiries) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Location Stats */}
        {Object.keys(locationStats).length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-[#1f1a17] mb-4">Bookings by Location</h2>
            <div className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-sm">
              <div className="space-y-4">
                {Object.entries(locationStats)
                  .sort(([, a], [, b]) => (b as number) - (a as number))
                  .map(([location, count]) => (
                    <div key={location}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-[#1f1a17]">{location}</span>
                        <span className="text-sm font-semibold text-[#c19a4a]">{count as number} bookings</span>
                      </div>
                      <div className="h-2 bg-[#f5efe3] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#c19a4a]"
                          style={{ width: `${((count as number) / totalBookings) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-[#1f1a17] mb-4">Quick Actions</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/admin/bookings"
              className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-[#1f1a17] mb-2">
                Manage Bookings
              </h3>
              <p className="text-sm text-[#5f574f]">
                View and update booking requests
              </p>
            </Link>

            <Link
              href="/admin/inquiries"
              className="rounded-2xl border border-[#e8d9c0] bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-[#1f1a17] mb-2">
                Manage Inquiries
              </h3>
              <p className="text-sm text-[#5f574f]">
                Review and respond to contact forms
              </p>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
