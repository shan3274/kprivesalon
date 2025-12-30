import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Twitter } from "lucide-react";

type FooterProps = {
  quickLinks: Array<{ label: string; href?: string; url?: string }>;
};

export function Footer({ quickLinks }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[var(--bg)] px-6 py-20 sm:px-12 lg:px-24">
      <div className="mx-auto max-w-4xl text-center">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <Image
            src="/logo/logo-black.jpg"
            alt="K Privé Salon"
            width={160}
            height={48}
            className="h-9 w-auto dark:hidden"
          />
          <Image
            src="/logo/logo-white.jpg"
            alt="K Privé Salon"
            width={160}
            height={48}
            className="hidden h-9 w-auto dark:block"
          />
        </div>

        {/* Eyebrow */}
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--gold)]">
          Newsletter Signup
        </p>

        {/* Heading */}
        <h2 className="mt-4 font-display text-3xl sm:text-4xl">
          Want To Get Updates On Hair
          <br />
          & Wellness News?
        </h2>

        {/* Email input */}
        <form className="mx-auto mt-10 flex max-w-md items-center gap-3 border-b border-[var(--border)] pb-3">
          <input
            type="email"
            placeholder="Your email"
            className="w-full bg-transparent text-sm text-[var(--ink)]
              placeholder:text-[var(--ink-soft)]
              focus:outline-none"
          />
          <button
            type="submit"
            className="text-xs font-semibold uppercase tracking-[0.2em]
              text-[var(--gold)] hover:opacity-80"
          >
            Subscribe
          </button>
        </form>

        {/* Navigation links */}
        <nav className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[var(--ink-soft)]">
          {quickLinks.map((link) => {
            const href = link.href || link.url || "#";
            return (
              <Link
                key={link.label}
                href={href}
                className="transition hover:text-[var(--gold)]"
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Social icons */}
        <div className="mt-8 flex justify-center gap-5">
          <a
            href="https://instagram.com"
            target="_blank"
            className="flex h-10 w-10 items-center justify-center rounded-full
              border border-[var(--border)]
              transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            className="flex h-10 w-10 items-center justify-center rounded-full
              border border-[var(--border)]
              transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            className="flex h-10 w-10 items-center justify-center rounded-full
              border border-[var(--border)]
              transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
          >
            <Twitter size={18} />
          </a>
        </div>

        {/* Copyright */}
        <p className="mt-10 text-xs text-[var(--ink-soft)]">
          © {year} <span className="text-[var(--gold)]">K Privé Salon</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
