import Link from "next/link";
import type { HomepageServiceItem } from "@/data/homepageContent";
import type { ServiceItem as LegacyServiceItem } from "@/data/home";

type ServiceVariant = HomepageServiceItem | LegacyServiceItem;

type ServicesSectionProps = {
  services: ServiceVariant[];
};

function getServiceLink(service: ServiceVariant): string {
  if ("link" in service && service.link) return service.link;
  if ("externalHref" in service && service.externalHref) return service.externalHref;
  if ("href" in service && service.href) return service.href;
  return "/services";
}

function getServiceImage(service: ServiceVariant): string {
  if ("image" in service && service.image) return service.image;
  return "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1";
}

export function ServicesSection({ services }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="
        scroll-mt-32 px-6 pb-24
        sm:px-12 sm:scroll-mt-36
        lg:px-24 lg:scroll-mt-40
        bg-[var(--bg)] transition-colors
      "
    >
      {/* Header */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
            Our Services
          </p>

          <h2 className="mt-4 max-w-2xl font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--ink)]">
            Tailored artistry for every moment—daily rituals to once-in-a-lifetime celebrations.
          </h2>
        </div>

        <Link
          href="/services"
          className="
            inline-flex items-center justify-center
            rounded-full border border-[var(--border)]
            px-6 py-3 text-sm font-semibold
            text-[var(--ink-soft)]
            hover:border-[var(--gold)]
            hover:text-[var(--gold)]
            transition-colors
          "
        >
          View Full Service Menu
        </Link>
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-6 text-[var(--ink-soft)]">
        Each pillar blends couture technique with concierge finishing so you can arrive,
        unwind, and leave transformed. Explore the studio specialities crafted by our
        international directors across South Mumbai.
      </p>

      {/* Cards */}
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const serviceLink = getServiceLink(service);

          return (
            <div
              key={service.title}
              className="
                group relative flex h-full flex-col justify-between
                overflow-hidden rounded-3xl
                bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--gold)]/10
                ring-1 ring-[var(--border)]
                shadow-lg
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl hover:ring-[var(--gold)]/50
                min-h-[320px]
              "
            >
              {/* Content */}
              <div className="relative z-10 flex h-full flex-col justify-between p-8">
                <div className="space-y-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--gold)]/10 text-2xl">
                    ✨
                  </div>
                  
                  <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
                    Signature Expertise
                  </p>

                  <h3 className="font-display text-2xl leading-snug text-[var(--ink)]">
                    {service.title}
                  </h3>
                </div>

                <Link
                  href={serviceLink}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    mt-8 inline-flex items-center text-sm font-semibold
                    text-[var(--gold)]
                    transition-colors
                    group-hover:text-[var(--gold-hover)]
                  "
                >
                  Explore {service.title}
                  <span className="ml-2 text-base">→</span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
