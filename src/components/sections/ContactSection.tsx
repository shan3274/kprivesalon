import Link from "next/link";
import type {
  HomepageCta,
  HomepageContactCard,
  HomepageSocialLink,
} from "@/data/homepageContent";
import type { ContactChannel, SocialLink as LegacySocialLink } from "@/data/home";

type ContactSectionProps = {
  ctas?: HomepageCta[];
  contactCards?: HomepageContactCard[];
  socialLinks?: HomepageSocialLink[] | LegacySocialLink[];
  contactChannels?: ContactChannel[];
};

export function ContactSection({
  ctas = [],
  contactCards,
  socialLinks = [],
  contactChannels,
}: ContactSectionProps) {
  const cards =
    contactCards ??
    contactChannels?.map((ch) => ({
      label: ch.label,
      value: ch.value,
      href: ch.href,
    })) ??
    [];

  const socials = socialLinks.map((s) => ({
    platform: "platform" in s ? s.platform : s.label,
    url: "url" in s ? s.url : s.href,
  }));

  return (
    <section
      id="contact"
      className="
        scroll-mt-32 px-6 pb-32
        sm:px-12 sm:scroll-mt-36
        lg:px-24 lg:scroll-mt-40
        bg-[var(--bg)]
      "
    >
      <div className="grid gap-14 lg:grid-cols-[0.85fr,1.15fr] lg:items-start">

        {/* Left content */}
        <div className="space-y-6 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
            Connect With Us
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--ink)]">
            Speak to our concierge team for personalised recommendations.
          </h2>

          <p className="text-base leading-7 text-[var(--ink-soft)]">
            Whether you are reserving a bridal lab, arranging a grooming ritual,
            or curating a multi-day itinerary, our specialists are ready to assist
            with impeccable timing and detail.
          </p>

          {/* CTA cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {ctas.map((cta) => (
              <div
                key={cta.title}
                className="
                  rounded-3xl
                  bg-[var(--surface)]
                  border border-[var(--border)]
                  p-6
                "
              >
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                  {cta.title}
                </p>

                <p className="mt-3 text-sm leading-6 text-[var(--ink-soft)]">
                  {cta.description}
                </p>

                <Link
                  href={cta.buttonUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    mt-4 inline-flex items-center
                    text-sm font-semibold
                    text-[var(--gold)]
                  "
                >
                  {cta.buttonText} →
                </Link>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="mt-8 flex flex-wrap gap-4">
            {socials.map((item) => (
              <Link
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex items-center rounded-full
                  border border-[var(--border)]
                  px-5 py-2
                  text-sm font-medium
                  text-[var(--ink-soft)]
                  hover:border-[var(--gold)]
                  hover:text-[var(--gold)]
                  transition-colors
                "
              >
                {item.platform}
              </Link>
            ))}
          </div>
        </div>

        {/* Right cards */}
        <div className="grid gap-6 sm:grid-cols-2">
          {cards.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className="
                group flex h-full flex-col
                rounded-3xl
                bg-[var(--surface)]
                border border-[var(--border)]
                p-6
                shadow-[0_16px_40px_rgba(0,0,0,0.14)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_22px_56px_rgba(0,0,0,0.2)]
              "
            >
              <span className="text-xs uppercase tracking-[0.32em] text-[var(--gold-muted)]">
                {channel.label}
              </span>

              <span className="mt-3 text-lg font-semibold text-[var(--ink)]">
                {channel.value}
              </span>

              <span className="mt-auto pt-6 text-sm font-semibold text-[var(--gold)]">
                Connect now →
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
