import type { HomepageNewServices } from "@/data/homepageContent";

type HighlightsSectionProps = {
  newServices: HomepageNewServices;
};

export function HighlightsSection({ newServices }: HighlightsSectionProps) {
  const [primaryImage, secondaryImage = primaryImage] =
    newServices.assets.images;

  return (
    <section
      id="highlights"
      className="
        scroll-mt-32 px-6 pb-24
        sm:px-12 sm:scroll-mt-36
        lg:px-24 lg:scroll-mt-40
        bg-[var(--bg)]
      "
    >
      <div
        className="
          rounded-[28px]
          border border-[var(--border)]
          bg-[var(--surface)]
          p-8 sm:p-12
          shadow-[0_14px_40px_rgba(0,0,0,0.12)]
        "
      >
        <div className="grid gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:items-start">
          {/* Left content */}
          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[var(--gold)]">
                New Launch
              </p>

              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl text-[var(--ink)]">
                {newServices.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--ink-soft)]">
                Built around{" "}
                <span className="font-semibold text-[var(--gold)]">
                  {newServices.highlight}
                </span>
                —our new permanent makeup lab designed for understated polish and
                easy upkeep.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoChip label="Ritual Flow" value="Consult · Mapping · Reveal" />
              <InfoChip
                label="Ideal Guest"
                value="Destination brides · Glow minimalists"
              />
              <InfoChip
                label="Aftercare"
                value="Hydrating veil · 48hr downtime"
              />
              <InfoChip label="Suite" value="Gamdevi PMU Studio" />
            </div>

            <p className="text-sm leading-6 text-[var(--ink-soft)] max-w-xl">
              Calm lighting, custom pigments, and featherlight pressure keep every
              reveal modern and camera ready.
            </p>
          </div>

          {/* Right media */}
          <div className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <MediaCard
                type="video"
                poster={primaryImage}
                src={newServices.assets.video}
                label="Studio Reel"
              />
              <MediaCard
                type="image"
                poster={secondaryImage}
                label="Detail Still"
              />
            </div>

            <div
              className="
                rounded-[22px]
                border border-[var(--border)]
                bg-[var(--surface)]
                px-5 py-4
                text-sm leading-6
                text-[var(--ink-soft)]
              "
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold-muted)]">
                Concierge note
              </p>

              <p className="mt-2">
                Booking now open with micro-consult slots every Thursday & Sunday.
                Limited to eight guests per week for a bespoke finish.
              </p>

              <p className="mt-3 text-xs uppercase tracking-[0.28em] text-[var(--gold)]">
                WhatsApp concierge to reserve
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

type MediaCardProps = {
  type: "video" | "image";
  src?: string;
  poster: string;
  label: string;
};

function MediaCard({ type, src, poster, label }: MediaCardProps) {
  return (
    <div
      className="
        group relative aspect-[4/3]
        overflow-hidden rounded-[22px]
        bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--gold)]/10
        border border-[var(--border)]
        transition-all duration-300
        hover:border-[var(--gold)]/50
        flex items-center justify-center
      "
    >
      <div className="text-center space-y-3">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--gold)]/10 text-4xl">
          {type === "video" ? "🎬" : "📸"}
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
          {label}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

type InfoChipProps = {
  label: string;
  value: string;
};

function InfoChip({ label, value }: InfoChipProps) {
  const icons: Record<string, string> = {
    "Ritual Flow": "🌸",
    "Ideal Guest": "✨",
    "Aftercare": "💧",
    "Suite": "🏛️"
  };

  return (
    <div
      className="
        rounded-[18px]
        bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--gold)]/10
        border border-[var(--border)]
        px-4 py-3
        transition-all duration-300
        hover:border-[var(--gold)]/50 hover:shadow-md
      "
    >
      <div className="flex items-center gap-2">
        <span className="text-lg">{icons[label] || "✦"}</span>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--gold)]">
          {label}
        </p>
      </div>
      <p className="mt-2 text-base text-[var(--ink)]">{value}</p>
    </div>
  );
}
