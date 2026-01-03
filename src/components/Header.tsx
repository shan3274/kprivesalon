"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import type { NavLink } from "@/data/home";
import { branches, contactChannels } from "@/data/home";
import { motion, AnimatePresence } from "framer-motion";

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

  const [bookingOpen, setBookingOpen] = useState(false); // desktop only
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoSrc =
    mounted && theme === "dark"
      ? "/logo/logo-black.jpg"
      : "/logo/logo-white.jpg";

  const effectiveNavLinks = navLinks?.length
    ? navLinks
    : FALLBACK_NAV_ITEMS;

  const branchLocations = useMemo(
    () => branches.map((b) => b.name),
    []
  );

  const conciergePhone =
    contactChannels.find((c) => c.label === "Concierge")?.value ??
    "+91 91361 26644";

  useEffect(() => {
    document.body.style.overflow =
      bookingOpen || mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen, mobileMenuOpen]);

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="fixed inset-x-0 top-0 z-40 bg-[var(--bg)] border-b border-[var(--border)] dark:border-[var(--gold-muted)]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => router.push("/")}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
          >
            <Image
              src={logoSrc}
              alt="K Privé"
              width={160}
              height={48}
              priority
              className="h-9 w-auto"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex flex-1 justify-center">
            <ul className="flex gap-7 text-[10px] tracking-[0.22em] whitespace-nowrap">
              {effectiveNavLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link">
                    {item.label.replace(/ /g, "\u00A0").toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-5">
            {/* Theme */}
            <button
              onClick={toggleTheme}
              className="text-lg text-ink hover:opacity-70 transition"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {/* Desktop Book Now */}
            <button
              onClick={() => setBookingOpen(true)}
              className="hidden lg:inline-flex border border-[var(--gold-muted)] px-5 py-2 text-[10px] tracking-[0.25em] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--bg)] transition"
            >
              BOOK&nbsp;NOW
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-xl text-ink"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
  {mobileMenuOpen && (
    <motion.div
      className="fixed inset-0 z-50 bg-black/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.aside
        className="absolute right-0 top-0 h-full w-[80%] max-w-xs bg-[var(--bg)] p-6"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1], // premium easing
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <span className="font-serif text-lg">Menu</span>
          <button onClick={() => setMobileMenuOpen(false)}>✕</button>
        </div>

        <ul className="flex flex-col gap-5 text-sm tracking-widest">
          {effectiveNavLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="nav-link block"
              >
                {item.label.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
      </motion.aside>
    </motion.div>
  )}
</AnimatePresence>


      {/* ================= DESKTOP BOOKING PANEL ================= */}
      {bookingOpen && (
        <div className="hidden lg:block">
          <button
            onClick={() => setBookingOpen(false)}
            className="fixed inset-0 z-40 bg-black/30"
          />

          <aside className="fixed top-0 right-0 z-50 h-full w-[360px] bg-[var(--surface)] shadow-2xl">
            <div className="flex items-center justify-between px-6 py-6 border-b border-[var(--border)] dark:border-[var(--gold-muted)]">
              <span className="font-serif text-lg text-ink">
                Book a Visit
              </span>
              <button onClick={() => setBookingOpen(false)}>✕</button>
            </div>

            <div className="px-6 py-6 overflow-y-auto h-[calc(100%-76px)]">
              <BookingRequestForm
                locations={branchLocations}
                timeSlots={BOOKING_TIME_SLOTS}
                conciergePhone={conciergePhone}
              />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
