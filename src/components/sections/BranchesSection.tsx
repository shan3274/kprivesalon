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
        ? {
            display: branch.phone.display,
            tel: branch.phone.tel,
          }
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
      ? {
          display: branch.phone,
          tel: sanitizeTel(branch.phone),
        }
      : undefined,
  };
}

const branchMedia: Record<string, { src: string; accent: string }> = {
  Gamdevi: {
    src: "https://images.pexels.com/photos/3993293/pexels-photo-3993293.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    accent: "#f7dba0",
  },
  "Pedder Road": {
    src: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    accent: "#d8c3a0",
  },
  "PDP Garden": {
    src: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    accent: "#f5e6cf",
  },
  "Petit Hall": {
    src: "https://images.pexels.com/photos/1319462/pexels-photo-1319462.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    accent: "#d9c9b0",
  },
  Agripada: {
    src: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    accent: "#f3dcb8",
  },
};

export function BranchesSection({ branches }: BranchesSectionProps) {
  return (
    <section id="branches" className="scroll-mt-32 px-6 pb-24 sm:px-12 sm:scroll-mt-36 lg:px-24 lg:scroll-mt-40">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Our Branches</p>
          <h2 className="font-display mt-4 text-4xl text-[#1f1a17] sm:text-5xl">Experience K Privé across South Mumbai.</h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-[#6f655c]">
          Each destination is choreographed with private lounges, aroma therapy, and signature refreshments to transform every
          appointment into a moment of calm.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr,1.1fr] lg:items-stretch">
        <div className="relative overflow-hidden rounded-3xl shadow-[0_26px_64px_rgba(31,26,23,0.18)] ring-1 ring-[#f5dfbf]/70">
          <Image
            src="https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1"
            alt="K Privé Salon luxury interiors"
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 520px, (min-width: 640px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/55 via-black/35 to-black/65" />
          <div className="relative z-10 flex h-full flex-col justify-between gap-10 p-10 text-white sm:p-14">
            <div className="space-y-4 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/70">Signature Locations</p>
              <h3 className="font-display text-3xl leading-snug sm:text-4xl">Six destinations curating couture beauty rituals.</h3>
              <p className="text-sm leading-6 text-white/75">
                Private suites, discreet concierge arrivals, and travel-ready finishing rooms anchor each address. Explore the map to
                find your closest K Privé experience.
              </p>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-white/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white/80">
              South Mumbai | Est. 2018
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {branches.map((branchData) => {
            const branch = normalizeBranch(branchData);
            const media = branchMedia[branch.name] ?? {
              src: "https://images.pexels.com/photos/3993446/pexels-photo-3993446.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
              accent: "#f1e4ce",
            };

            return (
              <div
                key={branch.name}
                className="group relative overflow-hidden rounded-3xl shadow-[0_18px_48px_rgba(31,26,23,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(31,26,23,0.2)]"
              >
                <Image
                  src={media.src}
                  alt={branch.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/65 to-black/85" />

                <div className="relative z-10 flex h-full flex-col justify-between p-7 text-white">
                  <div className="space-y-3">
                    <span
                      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em]"
                      style={{
                        backgroundColor: "rgba(0,0,0,0.35)",
                        border: `1px solid ${media.accent}`,
                      }}
                    >
                      {branch.name}
                    </span>
                    <p className="text-sm leading-6 text-white/80">{branch.address}</p>
                    {branch.phone ? (
                      <a
                        href={`tel:${branch.phone.tel}`}
                        className="inline-flex text-sm font-medium text-[#f7dba0] transition hover:text-white"
                      >
                        {branch.phone.display}
                      </a>
                    ) : null}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 text-sm">
                    <Link
                      href={branch.visitUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-white/30 px-4 py-2 text-white transition hover:bg-white/20"
                    >
                      Visit Location
                    </Link>
                    <Link
                      href={branch.reviewUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-white/30 px-4 py-2 text-white transition hover:bg-white/20"
                    >
                      Reviews
                    </Link>
                    <Link
                      href={branch.detailUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-white/30 px-4 py-2 text-white transition hover:bg-white/20"
                    >
                      Explore Salon
                    </Link>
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
