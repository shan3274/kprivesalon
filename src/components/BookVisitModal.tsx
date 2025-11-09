"use client";

import { useCallback, useEffect, useState } from "react";
import { BookingRequestForm } from "@/components/BookingRequestForm";

type BookVisitModalProps = {
  locations: string[];
  timeSlots: string[];
  conciergePhone: string;
  delayMs?: number;
};

export function BookVisitModal({ locations, timeSlots, conciergePhone, delayMs = 2600 }: BookVisitModalProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsMounted(true);
      window.requestAnimationFrame(() => setIsVisible(true));
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [delayMs]);

  const closeModal = useCallback(() => {
    setIsVisible(false);
    window.setTimeout(() => setIsMounted(false), 280);
  }, []);

  useEffect(() => {
    if (!isMounted) {
      document.body.classList.remove("overflow-hidden");
      return;
    }

    document.body.classList.add("overflow-hidden");

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMounted, closeModal]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center px-4 py-8">
      <div
        className="absolute inset-0 bg-black/10 opacity-0 backdrop-blur-sm transition-opacity duration-300 data-[state=open]:opacity-100"
        data-state={isVisible ? "open" : "closed"}
        aria-hidden="true"
        onClick={closeModal}
      />

      <div className="relative z-10 w-full max-w-5xl md:w-[60vw]">
        <div
          className="relative flex max-h-[80vh] flex-col overflow-hidden rounded-[40px] border border-[#efe3d1]/80 bg-white/95 opacity-0 shadow-[0_36px_110px_rgba(31,26,23,0.25)] transition-all duration-300 data-[state=open]:translate-y-0 data-[state=open]:opacity-100 data-[state=closed]:-translate-y-4"
          data-state={isVisible ? "open" : "closed"}
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-start justify-between gap-4 border-b border-white/40 bg-gradient-to-r from-[#fdf3df] via-white to-[#fdf3df] px-6 py-5 sm:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#c19a4a]">Privé Concierge</p>
              <h2 className="mt-2 text-lg font-semibold text-[#1f1a17] sm:text-xl">
                Reserve your luxury visit in a few moments.
              </h2>
              <p className="mt-1 text-sm text-[#5f574f]">
                Share your details and our concierge will confirm within minutes.
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border border-[#e6dccb] bg-white text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              aria-label="Close booking modal"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-6 pt-5 sm:px-6">
            <BookingRequestForm
              locations={locations}
              timeSlots={timeSlots}
              conciergePhone={conciergePhone}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
