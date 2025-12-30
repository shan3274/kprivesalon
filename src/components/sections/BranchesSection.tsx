import Image from "next/image";
import Link from "next/link";
import type { HomepageBranch } from "@/data/homepageContent";
import type { Branch as LegacyBranch } from "@/data/home";

type BranchVariants = HomepageBranch | LegacyBranch;

type BranchesSectionProps = {
  branches: BranchVariants[];
};

type NormalizedBranch = {
  name: string;
  address: string;
  visitUrl: string;
  reviewUrl: string;
  detailUrl: string;
  phone?: {
    display: string;
    tel: string;
  };
};

function isHomepageBranch(branch: BranchVariants): branch is HomepageBranch {
  return "visitUrl" in branch;
}

function sanitizeTel(value: string) {
  return value.replace(/[^+\d]/g, "");
}

function normalizeBranch(branch: BranchVariants): NormalizedBranch {
  if (isHomepageBranch(branch)) {
    return {
      name: branch.name,
      address: branch.address,
      visitUrl: branch.visitUrl,
      reviewUrl: branch.reviewUrl,
      detailUrl: branch.detailPage,
      phone: branch.phone
        ? { display: branch.phone.display, tel: branch.phone.tel }
        : undefined,
    };
  }

  return {
    name: branch.name,
    address: branch.address,
    visitUrl: branch.mapUrl ?? branch.reviewUrl ?? "/our-branches",
    reviewUrl: branch.reviewUrl ?? branch.mapUrl ?? "/our-branches",
    detailUrl: "/our-branches",
    phone: branch.phone
      ? { display: branch.phone, tel: sanitizeTel(branch.phone) }
      : undefined,
  };
}

const branchMedia: Record<string, { src: string; accent: string }> = {
  Gamdevi: {
    src: "https://images.pexels.com/photos/3993293/pexels-photo-3993293.jpeg",
    accent: "var(--gold)",
  },
  "Pedder Road": {
    src: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg",
    accent: "var(--gold)",
  },
  "PDP Garden": {
    src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg",
    accent: "var(--gold)",
  },
  "Petit Hall": {
    src: "https://images.pexels.com/photos/1319462/pexels-photo-1319462.jpeg",
    accent: "var(--gold)",
  },
  Agripada: {
    src: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg",
    accent: "var(--gold)",
  },
};

export function BranchesSection({ branches }: BranchesSectionProps) {
  return (
    <section
      id="branches"
      className="
        scroll-mt-32 px-6 pb-24
        sm:px-12 sm:scroll-mt-36
        lg:px-24 lg:scroll-mt-40
        bg-[var(--bg)]
      "
    >
      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
            Our Branches
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--ink)]">
            Experience K Privé across South Mumbai.
          </h2>
        </div>

        <p className="max-w-xl text-sm leading-6 text-[var(--ink-soft)]">
          Each destination is choreographed with private lounges, aroma therapy,
          and signature refreshments to transform every appointment into a moment of calm.
        </p>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr,1.1fr] lg:items-stretch">
        {/* Hero */}
        <div
          className="
            relative overflow-hidden rounded-3xl
            ring-1 ring-[var(--border)]
            shadow-[0_22px_56px_rgba(0,0,0,0.25)]
          "
        >
          <Image
            src="https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg"
            alt="K Privé Salon luxury interiors"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 520px, 100vw"
          />

          <div className="absolute inset-0 bg-gradient-to-br from-black/65 via-black/40 to-black/75" />

          <div className="relative z-10 flex h-full flex-col justify-between gap-10 p-10 sm:p-14 text-white">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
                Signature Locations
              </p>
              <h3 className="font-display text-3xl sm:text-4xl">
                Six destinations curating couture beauty rituals.
              </h3>
              <p className="text-sm leading-6 text-white/75">
                Private suites, discreet concierge arrivals, and travel-ready finishing rooms anchor each address.
              </p>
            </div>

            <span className="inline-flex w-fit rounded-full bg-white/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              South Mumbai · Est. 2018
            </span>
          </div>
        </div>

        {/* Branch cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {branches.map((branchData) => {
            const branch = normalizeBranch(branchData);
            const media = branchMedia[branch.name];

            return (
              <div
                key={branch.name}
                className="
                  group relative overflow-hidden rounded-3xl
                  ring-1 ring-[var(--border)]
                  shadow-[0_16px_44px_rgba(0,0,0,0.22)]
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(0,0,0,0.32)]
                "
              >
                <Image
                  src={media?.src ?? "https://images.pexels.com/photos/3993446/pexels-photo-3993446.jpeg"}
                  alt={branch.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/65 to-black/85" />

                <div className="relative z-10 flex h-full flex-col justify-between p-7 text-white">
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full border border-[var(--gold)]/40 bg-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]">
                      {branch.name}
                    </span>

                    <p className="text-sm leading-6 text-white/80">
                      {branch.address}
                    </p>

                    {branch.phone && (
                      <a
                        href={`tel:${branch.phone.tel}`}
                        className="inline-flex text-sm font-medium text-[var(--gold)] hover:text-white"
                      >
                        {branch.phone.display}
                      </a>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 text-sm">
                    {[
                      { label: "Visit Location", href: branch.visitUrl },
                      { label: "Reviews", href: branch.reviewUrl },
                      { label: "Explore Salon", href: branch.detailUrl },
                    ].map((btn) => (
                      <Link
                        key={btn.label}
                        href={btn.href}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-flex items-center rounded-full
                          border border-white/30
                          px-4 py-2 text-white
                          hover:bg-white/20
                          transition
                        "
                      >
                        {btn.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
