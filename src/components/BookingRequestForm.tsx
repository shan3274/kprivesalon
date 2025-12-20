'use client';

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

type BookingRequestFormProps = {
  locations: string[];
  timeSlots: string[];
  conciergePhone: string;
};

export function BookingRequestForm({ locations, timeSlots, conciergePhone }: BookingRequestFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const phoneHref = `tel:${conciergePhone.replace(/[^+0-9]/g, "")}`;
  const occasionOptions = [
    "Bridal Celebration",
    "Glow Lab Ritual",
    "Hair Couture",
    "Nail Artistry",
    "PMU Session",
    "VIP Group Visit",
  ];

  return (
    <div className="relative flex h-full flex-col gap-6 overflow-hidden rounded-[34px] bg-gradient-to-br from-[#fbf3e4] via-[#fdf8ef] to-white p-6 shadow-[0_28px_70px_rgba(31,26,23,0.14)] ring-1 ring-[#f1e4cf]/80 sm:p-8">
      <div className="pointer-events-none absolute -top-20 right-[-40%] h-56 w-56 rounded-full bg-[#c19a4a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-[-20%] h-60 w-60 rounded-full bg-[#f5dfbf]/30 blur-3xl" />
      <div className="relative flex items-center justify-between gap-4 rounded-3xl border border-white/60 bg-white/70 px-5 py-4 text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a] shadow-[0_12px_30px_rgba(31,26,23,0.08)]">
        <span>Concierge Request</span>
        <span className="rounded-full bg-[#c19a4a]/15 px-3 py-1 text-[0.75rem] font-semibold text-[#c19a4a]">
          Response in 15 mins
        </span>
      </div>

      <form
        className="relative space-y-6"
        onSubmit={async (event) => {
          event.preventDefault();
          setIsSubmitting(true);
          setError(null);

          const form = event.currentTarget;
          const formData = new FormData(form);
          const supabase = createClient();

          try {
            const { error: submitError } = await supabase
              .from('bookings')
              .insert({
                name: formData.get('name') as string,
                phone: formData.get('phone') as string,
                location: formData.get('location') as string,
                preferred_time: formData.get('timeslot') as string,
                message: `Occasion: ${formData.get('occasion') || 'Not specified'}\nNotes: ${formData.get('notes') || 'None'}`,
                status: 'pending'
              });

            if (submitError) throw submitError;

            setIsSubmitted(true);
            form.reset();
          } catch (err) {
            console.error('Error submitting booking:', err);
            setError('Failed to submit booking. Please try calling the concierge directly.');
          } finally {
            setIsSubmitting(false);
          }
        }}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="guest-name" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Full Name
            </label>
            <input
              id="guest-name"
              name="name"
              type="text"
              required
              placeholder="Enter your name"
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            />
          </div>

          <div>
            <label htmlFor="guest-phone" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Phone Number
            </label>
            <input
              id="guest-phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              placeholder="+91 90000 00000"
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            />
          </div>

          <div>
            <label htmlFor="guest-location" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Preferred Location
            </label>
            <select
              id="guest-location"
              name="location"
              required
              defaultValue=""
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            >
              <option value="" disabled>
                Select a salon
              </option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guest-timeslot" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Preferred Time Slot
            </label>
            <select
              id="guest-timeslot"
              name="timeslot"
              required
              defaultValue=""
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            >
              <option value="" disabled>
                Select a preferred time
              </option>
              {timeSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guest-occasion" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Occasion
            </label>
            <select
              id="guest-occasion"
              name="occasion"
              defaultValue=""
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            >
              <option value="" disabled>
                Select occasion (optional)
              </option>
              {occasionOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="guest-notes" className="block text-xs font-semibold uppercase tracking-[0.32em] text-[#b59c7a]">
              Notes
            </label>
            <textarea
              id="guest-notes"
              name="notes"
              rows={3}
              placeholder="Share inspiration, group size, or glam requests"
              className="mt-3 w-full rounded-2xl border border-[#eadabe] bg-white/90 px-4 py-3 text-sm text-[#1f1a17] shadow-inner shadow-[#f7efe1] outline-none transition focus:border-[#c19a4a] focus:ring-2 focus:ring-[#f3e3c3]"
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl bg-white/70 p-5 shadow-[0_16px_36px_rgba(31,26,23,0.12)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Tailored Arrival</p>
            <p className="mt-1 text-sm text-[#5f574f]">
              Our concierge curates suites, specialists, and refreshments before you arrive.
            </p>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a] disabled:opacity-50 disabled:cursor-not-allowed sm:w-auto"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-600">
            {error}
          </div>
        )}
      </form>

      <div className="relative space-y-4 rounded-3xl border border-white/60 bg-white/65 p-6 text-sm text-[#5f574f] shadow-[0_18px_40px_rgba(31,26,23,0.12)]">
        {isSubmitted ? (
          <p className="text-[#1f1a17]">
            Thank you. Our concierge will confirm availability shortly and follow up via WhatsApp for any finishing touches.
          </p>
        ) : (
          <p>
            Prefer instant assistance? Call the concierge and we will secure the perfect slot while you are on the line.
          </p>
        )}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs uppercase tracking-[0.3em] text-[#b59c7a]">Daily 10:00 AM – 8:00 PM</div>
          <a
            href={phoneHref}
            className="inline-flex w-full items-center justify-center rounded-full border border-[#e6dccb] px-5 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a] sm:w-auto"
          >
            Call Concierge
          </a>
        </div>
      </div>
    </div>
  );
}
