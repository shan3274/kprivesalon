import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import LogoutButton from '../dashboard/LogoutButton';

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  // Fetch bookings from Supabase
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching bookings:', error);
  }

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    confirmed: 'bg-green-100 text-green-800 border-green-200',
    cancelled: 'bg-red-100 text-red-800 border-red-200',
  };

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
                <h1 className="text-lg sm:text-2xl font-bold text-[#1f1a17]">Bookings</h1>
                <p className="text-xs sm:text-sm text-[#5f574f]">{bookings?.length || 0} total</p>
              </div>
            </div>
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-4 sm:py-8">
        {error && (
          <div className="mb-6 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">
            Error loading bookings: {error.message}
          </div>
        )}

        {!bookings || bookings.length === 0 ? (
          <div className="rounded-2xl border border-[#e8d9c0] bg-white p-12 text-center">
            <p className="text-[#5f574f]">No bookings yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-[#e8d9c0] bg-white p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#1f1a17]">
                      {booking.name}
                    </h3>
                    <p className="text-sm text-[#5f574f]">
                      {new Date(booking.created_at).toLocaleString('en-IN', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                      statusColors[booking.status as keyof typeof statusColors] || statusColors.pending
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-1">
                      Phone
                    </p>
                    <a 
                      href={`tel:${booking.phone}`}
                      className="text-sm text-[#c19a4a] hover:underline"
                    >
                      {booking.phone}
                    </a>
                  </div>

                  {booking.email && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-1">
                        Email
                      </p>
                      <a 
                        href={`mailto:${booking.email}`}
                        className="text-sm text-[#c19a4a] hover:underline truncate block"
                      >
                        {booking.email}
                      </a>
                    </div>
                  )}

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-1">
                      Location
                    </p>
                    <p className="text-sm text-[#1f1a17]">{booking.location}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-1">
                      Preferred Time
                    </p>
                    <p className="text-sm text-[#1f1a17]">{booking.preferred_time}</p>
                  </div>
                </div>

                {booking.message && (
                  <div className="mt-4 pt-4 border-t border-[#e8d9c0]">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#b59c7a] mb-2">
                      Message
                    </p>
                    <p className="text-sm text-[#5f574f] whitespace-pre-line">
                      {booking.message}
                    </p>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="mt-4 pt-4 border-t border-[#e8d9c0] flex flex-wrap gap-2">
                  <a
                    href={`tel:${booking.phone}`}
                    className="inline-flex items-center justify-center rounded-full bg-[#c19a4a] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#d7b56a]"
                  >
                    Call Customer
                  </a>
                  {booking.email && (
                    <a
                      href={`mailto:${booking.email}`}
                      className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-4 py-2 text-xs font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                    >
                      Send Email
                    </a>
                  )}
                  <a
                    href={`https://wa.me/${booking.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-4 py-2 text-xs font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
