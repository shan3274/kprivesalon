import Link from "next/link";
import type { HomepageOpeningHour, HomepageQuickLink } from "@/data/homepageContent";
import type { QuickLink as LegacyQuickLink } from "@/data/home";

type FooterProps = {
  quickLinks: Array<HomepageQuickLink | LegacyQuickLink>;
  openingHours?: HomepageOpeningHour[];
};

export function Footer({ quickLinks, openingHours = [] }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#efe3d1] bg-[#fdf7ec] px-6 py-14 sm:px-12 lg:px-24">
      <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="space-y-4 md:max-w-sm">
          <div className="text-xs font-semibold uppercase tracking-[0.4em] text-[#c19a4a]">K Privé Salon</div>
          <p className="text-sm text-[#6f655c]">
            Copyright © {currentYear} K Privé Salon. Curating premium, minimal, and transformative beauty experiences across
            Mumbai.
          </p>
        </div>
        <div className="grid w-full gap-8 sm:grid-cols-2 md:max-w-2xl">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm text-[#5f574f]">
              {quickLinks.map((link) => {
                const href = "url" in link ? link.url : link.href;
                return (
                  <li key={link.label}>
                    <Link href={href} target="_blank" rel="noreferrer" className="transition hover:text-[#c19a4a]">
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#b59c7a]">Hours</p>
            <ul className="mt-4 space-y-3 text-sm text-[#5f574f]">
              {openingHours.map((entry) => (
                <li key={entry.location}>
                  {entry.location} · {entry.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
