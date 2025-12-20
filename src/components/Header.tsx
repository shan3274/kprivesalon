"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { NavLink } from "@/data/home";

type HeaderProps = {
  navLinks: NavLink[];
};

export function Header({ navLinks }: HeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const resolveHref = (item: NavLink) => {
    if (item.external) {
      return item.href;
    }

    const label = item.label.toLowerCase();
    const isAnchorLink = item.href.startsWith("#");

    if (label === "home") {
      return "/";
    }

    if (label === "contact us") {
      return "/contact";
    }

    if (isAnchorLink) {
      return isHome ? item.href : `/${item.href}`;
    }

    return item.href;
  };

  const route = useRouter();

  const branches = [
    { name: "Gamdevi", phone: "9136126644" },
    { name: "Pedder Road", phone: "9524088088" },
    { name: "PDP Garden", phone: "7700005662" },
    { name: "Petit Hall", phone: "9090030358" },
    { name: "Agripada", phone: "7030301064" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top contact bar */}
      <div className="bg-gradient-to-r from-[#c19a4a] to-[#d4af65] text-white">
        <div className="mx-auto max-w-7xl px-4 py-2">
          <div className="hidden items-center justify-center gap-6 text-xs lg:flex">
            {branches.map((branch, idx) => (
              <a
                key={branch.name}
                href={`tel:+91${branch.phone}`}
                className="flex items-center gap-1.5 transition hover:text-[#fdf9f3]"
              >
                <span className="font-semibold">{branch.name}</span>
                <span className="text-white/80">-</span>
                <span>{branch.phone}</span>
              </a>
            ))}
          </div>
          {/* Mobile scrolling marquee */}
          <div className="overflow-hidden lg:hidden">
            <div className="animate-marquee whitespace-nowrap text-xs">
              {branches.map((branch) => (
                <span key={branch.name} className="inline-block px-4">
                  <a href={`tel:+91${branch.phone}`} className="font-semibold">
                    {branch.name}
                  </a>
                  {" - "}
                  {branch.phone}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pt-3 pb-3 sm:px-10 sm:pt-4 lg:px-24">
        <div className="flex items-center justify-between rounded-full border border-[#e6dccb] bg-white/80 px-6 py-3 shadow-[0_18px_40px_rgba(31,26,23,0.08)] backdrop-blur">
          <div className="text-xs font-semibold uppercase tracking-[0.4em] text-[#c19a4a] cursor-pointer" onClick={()=>route.push("/")}>K Privé Salon</div>
          <nav className="hidden items-center gap-5 text-xs md:flex">
            {navLinks.map((item) => {
              const href = resolveHref(item);
              const className = "relative transition-all duration-300 text-[#5f574f] hover:text-[#c19a4a] after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-[#c19a4a] after:transition-all after:duration-300 hover:after:w-full";
              return item.external ? (
                <Link key={item.label} href={href} target="_blank" rel="noreferrer" className={className}>
                  {item.label}
                </Link>
              ) : (
                <Link key={item.label} href={href} className={className}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/book-a-visit"
              className="hidden items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-5 py-2 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a] md:inline-flex"
            >
              Book A Visit
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] bg-white px-3 py-2 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a] md:hidden"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="md:hidden">
          <div
            className="fixed inset-0 z-40 bg-black/10 opacity-0 backdrop-blur-sm transition-opacity duration-300 data-[state=open]:opacity-100"
            data-state={isMenuOpen ? "open" : "closed"}
            onClick={() => setIsMenuOpen(false)}
          />
          <div
            className="fixed inset-x-4 top-24 z-50 origin-top scale-95 rounded-3xl border border-[#efe3d1]/80 bg-white/95 p-6 opacity-0 shadow-[0_26px_72px_rgba(31,26,23,0.2)] transition-all duration-300 data-[state=open]:scale-100 data-[state=open]:opacity-100"
            data-state={isMenuOpen ? "open" : "closed"}
          >
            <nav className="flex flex-col gap-4 text-sm">
              {navLinks.map((item) => {
                const href = resolveHref(item);
                const className = "flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-[#5f574f] transition hover:border-[#c19a4a] hover:bg-[#fdf8ef] hover:text-[#c19a4a]";

                return item.external ? (
                  <Link
                    key={item.label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className={className}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                    <span className="text-base">↗</span>
                  </Link>
                ) : (
                  <Link
                    key={item.label}
                    href={href}
                    className={className}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                    <span className="text-base">→</span>
                  </Link>
                );
              })}
            </nav>
            <Link
              href="/book-a-visit"
              className="mt-6 flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
              onClick={() => setIsMenuOpen(false)}
            >
              Book A Visit
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
