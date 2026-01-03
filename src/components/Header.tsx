"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import { BookingRequestForm } from "@/components/BookingRequestForm";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import NavBar, { type IMenu } from "@/components/ui/navbar";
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

  // Transform nav links to IMenu format with branches dropdown
  const menuList: IMenu[] = useMemo(() => {
    return effectiveNavLinks.map((link, index) => {
      // Check if this is the branches link
      if (link.label.toLowerCase().includes('branch')) {
        return {
          id: index + 1,
          title: link.label,
          url: link.href,
          dropdown: true,
          items: branches.map((branch, branchIndex) => ({
            id: branchIndex + 1,
            title: branch.name,
            url: `/our-branches/${branch.name.toLowerCase().replace(/\s+/g, '-')}`,
          })),
        };
      }
      // Regular nav items
      return {
        id: index + 1,
        title: link.label,
        url: link.href,
      };
    });
  }, [effectiveNavLinks]);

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
      {/* ================= TOP BAR WITH BRANCHES (Desktop Only) ================= */}
      <div className="hidden lg:block fixed inset-x-0 top-0 z-50 bg-[var(--bg)]/95 border-b border-[var(--border)] backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 py-2">
          <div className="flex items-center justify-center gap-6 text-[10px] tracking-wide">
            {branches.map((branch) => (
              <a
                key={branch.name}
                href={`https://wa.me/${branch.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--ink)] hover:text-[var(--gold)] transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <span className="font-semibold">{branch.name}</span>
                <span className="opacity-40">•</span>
                <span className="opacity-70">{branch.phone}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ================= HEADER ================= */}
      <header className="fixed inset-x-0 top-0 lg:top-[41px] z-40 bg-[var(--bg)] border-b border-[var(--border)] dark:border-[var(--gold-muted)]">
        <div className="mx-auto max-w-7xl px-6 py-5 flex items-center justify-between relative">
          {/* Left - Theme Toggle (Mobile only) */}
          <div className="lg:hidden flex items-center z-10">
            {mounted && (
              <ThemeToggle 
                isDark={theme === "dark"}
                onToggle={toggleTheme}
              />
            )}
          </div>

          {/* Center - Logo */}
          <div
            onClick={() => router.push("/")}
            className="cursor-pointer absolute left-1/2 -translate-x-1/2 lg:static lg:left-auto lg:translate-x-0 z-0"
            role="button"
            tabIndex={0}
          >
            <Image
              src={logoSrc}
              alt="K Privé"
              width={160}
              height={48}
              priority
              className="h-10 lg:h-9 w-auto"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex flex-1 justify-center">
            <NavBar list={menuList} />
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-5 z-10">
            {/* Desktop Theme Toggle */}
            <div className="hidden lg:block">
              {mounted && (
                <ThemeToggle 
                  isDark={theme === "dark"}
                  onToggle={toggleTheme}
                />
              )}
            </div>

            {/* Desktop Book Now */}
            <button
              onClick={() => setBookingOpen(true)}
              className="hidden lg:inline-flex border border-[var(--gold-muted)] px-5 py-2 text-[10px] tracking-[0.25em] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--bg)] transition"
            >
              BOOK&nbsp;NOW
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-xl text-[var(--ink)] w-8 h-8 flex items-center justify-center"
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
      className="fixed inset-0 z-[60] bg-black/40"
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

        {/* Branches in Mobile Menu */}
        <div className="mt-8 pt-6 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--ink-soft)] mb-4">OUR BRANCHES</p>
          <div className="flex flex-col gap-3">
            {branches.map((branch) => (
              <a
                key={branch.name}
                href={`https://wa.me/${branch.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--ink)] hover:text-[var(--gold)] transition-colors"
              >
                <div className="text-xs font-semibold">{branch.name}</div>
                <div className="text-[10px] opacity-70 mt-0.5">{branch.phone}</div>
              </a>
            ))}
          </div>
        </div>
      </motion.aside>
    </motion.div>
  )}
</AnimatePresence>


      {/* ================= DESKTOP BOOKING PANEL ================= */}
      {bookingOpen && (
        <div className="hidden lg:block">
          <button
            onClick={() => setBookingOpen(false)}
            className="fixed inset-0 z-[45] bg-black/30"
          />

          <aside className="fixed top-0 right-0 z-[55] h-full w-[360px] bg-[var(--surface)] shadow-2xl">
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
