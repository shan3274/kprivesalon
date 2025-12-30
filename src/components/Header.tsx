"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import type { NavLink } from "@/data/home";
import { branches, contactChannels } from "@/data/home";

type HeaderProps = {
  navLinks?: NavLink[];
};

const FALLBACK_NAV_ITEMS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services Offered", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Offers", href: "/offers" },
  { label: "Rate Card", href: "/rate-card" },
  { label: "Branches", href: "/our-branches" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

const BOOKING_TIME_SLOTS = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
];

export function Header({ navLinks }: HeaderProps) {
  const router = useRouter();
  const { theme, toggleTheme, mounted } = useTheme();
  const [bookingOpen, setBookingOpen] = useState(false);

  const logoSrc = mounted && theme === "dark" ? "/logo/logo-black.jpg" : "/logo/logo-white.jpg";

  const effectiveNavLinks = navLinks?.length ? navLinks : FALLBACK_NAV_ITEMS;

  const branchLocations = useMemo(() => branches.map((branch) => branch.name), []);
  const conciergePhone =
    contactChannels.find((channel) => channel.label === "Concierge")?.value ?? "+91 91361 26644";

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 bg-[var(--bg)] border-b border-[var(--border)] dark:border-[var(--gold-muted)]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          <div
            onClick={() => router.push("/")}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                router.push("/");
              }
            }}
            aria-label="Go to homepage"
          >
            <span className="sr-only">K Privé</span>
            <Image
              src={logoSrc}
              alt="K Privé"
              width={160}
              height={48}
              priority
              className="h-9 w-auto"
            />
          </div>

          <nav className="hidden lg:flex flex-1 justify-center">
            <ul className="flex gap-7 text-[10px] tracking-[0.22em] whitespace-nowrap">
              {effectiveNavLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                  >
                    {item.label.replace(/ /g, "\u00A0").toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <button
              onClick={toggleTheme}
              className="text-lg text-ink transition hover:opacity-70"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              type="button"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="hidden md:inline-flex border border-[var(--gold-muted)] px-5 py-2 text-[10px] tracking-[0.25em] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--bg)] transition"
              aria-label="Open booking panel"
            >
              BOOK&nbsp;NOW
            </button>

            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="text-lg text-ink hover:opacity-70 transition"
              aria-label="Open booking panel"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {bookingOpen && (
        <button
          type="button"
          onClick={() => setBookingOpen(false)}
          className="fixed inset-0 z-40 bg-black/30"
          aria-label="Close booking panel"
        />
      )}

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[360px] bg-[var(--surface)] shadow-2xl transform transition-transform duration-300 ${
          bookingOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!bookingOpen}
      >
        <div className="flex items-center justify-between px-6 py-6 border-b border-[var(--border)] dark:border-[var(--gold-muted)]">
          <span className="font-serif text-lg text-ink">Book a Visit</span>
          <button
            type="button"
            onClick={() => setBookingOpen(false)}
            className="text-xl text-ink hover:opacity-70 transition"
            aria-label="Close booking panel"
          >
            ✕
          </button>
        </div>

        <div className="px-6 py-6 overflow-y-auto h-[calc(100%-76px)]">
          <BookingRequestForm
            locations={branchLocations}
            timeSlots={BOOKING_TIME_SLOTS}
            conciergePhone={conciergePhone}
          />
        </div>
      </aside>
    </>
  );
}
