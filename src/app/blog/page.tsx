import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { navLinks, quickLinks } from "@/data/home";

export const metadata: Metadata = {
  title: "Blog | K Privé Salon Insights & Ritual Diaries",
  description:
    "Explore K Privé Salon's blog featuring beauty rituals, bridal diaries, glow lab tips, and the latest couture salon news across South Mumbai.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | K Privé Salon Insights & Ritual Diaries",
    description:
      "Read the K Privé Salon blog for luxury beauty insights, bridal command stories, glow lab guides, and concierge-approved rituals.",
    url: "https://kprivesalon.com/blog",
  },
};

type FeaturedPost = {
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  cover: string;
  href: string;
  external?: boolean;
};

const featuredPosts: FeaturedPost[] = [
  {
    title: "The Couture Bridal Glow Playbook",
    excerpt:
      "A step-by-step ritual timeline to achieve a signature K Privé bridal glow, complete with glow lab series, hair couture touchpoints, and concierge cues.",
    author: "K Privé Concierge",
    date: "Nov 09, 2025",
    readTime: "6 min read",
    cover:
      "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
    href: "/blog/the-couture-bridal-glow-playbook",
    external: false,
  },
  {
    title: "Designing A Couture Bridal Itinerary",
    excerpt:
      "How our bridal command choreographs multi-day celebrations—from pre-wedding rituals to aisle-ready artistry and after-party glow.",
    author: "Kajal Pujara",
    date: "Oct 24, 2025",
    readTime: "7 min read",
    cover:
      "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
    href: "https://kprivesalon.com/blog/designing-a-couture-bridal-itinerary/",
  },
  {
    title: "Glow Lab Rituals For Glass Skin",
    excerpt:
      "A peek into the lymphatic sculpting, LED infusion, and dermal layering inside our glow labs for a runway-level finish.",
    author: "Glow Lab Collective",
    date: "Sep 12, 2025",
    readTime: "5 min read",
    cover:
      "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
    href: "https://kprivesalon.com/blog/glow-lab-rituals-for-glass-skin/",
  },
  {
    title: "Keratin Couture + Colour Command",
    excerpt:
      "Protective bond-building tips from our creative directors before you say yes to keratin smoothing and couture colour.",
    author: "Creative Directors",
    date: "Aug 18, 2025",
    readTime: "6 min read",
    cover:
      "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1600&dpr=1",
    href: "https://kprivesalon.com/blog/keratin-couture-colour-command/",
  },
];

const ritualGuides = [
  {
    title: "How To Prepare For A Glow Lab Facial",
    href: "https://kprivesalon.com/how-to-prepare-for-a-facial/",
  },
  {
    title: "Bridal Trial Day Checklist",
    href: "https://kprivesalon.com/bridal-trial-day-checklist/",
  },
  {
    title: "Hair Spa Or Keratin?",
    href: "https://kprivesalon.com/hair-spa-vs-keratin-treatment/",
  },
  {
    title: "Curating Your Bridal Skincare Timeline",
    href: "https://kprivesalon.com/bridal-skincare-timeline/",
  },
];

const blogCategories = [
  {
    label: "Bridal Diaries",
    description: "Destination-ready bridal looks, travel squads, and multi-day celebrations inside our couture suites.",
  },
  {
    label: "Glow Lab",
    description: "Clinical skincare guidance, home-care pairings, and dermal innovations from our specialists.",
  },
  {
    label: "Hair Couture",
    description: "Couture colours, keratin updates, and trend reports led by our creative directors.",
  },
  {
    label: "Nail & PMU",
    description: "Editorial nail artistry, Japanese gel trends, and PMU techniques for lasting definition.",
  },
];

export default function BlogPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr,0.9fr] lg:items-start">
            <div className="space-y-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Privé Journal</p>
              <h1 className="font-display text-4xl leading-tight text-[#1f1a17] sm:text-5xl lg:text-6xl">
                Stories, rituals, and insider tips from our couture collectives.
              </h1>
              <p className="text-base leading-7 text-[#5f574f]">
                Dive into the rituals that shape K Privé Salon—from bridal command itineraries and glow lab skincare to the latest
                keratin couture and nail artistry notes.
              </p>
              <p className="text-base leading-7 text-[#6f655c]">
                New features drop each week, curated by our creative directors and concierge. Bookmark the guides you love or share
                them with your inner circle.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="https://kprivesalon.com/blog/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-2.5 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
                >
                  Visit Full Blog ↗
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-2.5 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
                >
                  Pitch A Feature
                </Link>
              </div>
            </div>

            <div className="space-y-6 rounded-[32px] border border-[#f3e2c8]/70 bg-white/85 p-8 shadow-[0_22px_58px_rgba(31,26,23,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Ritual Guides</p>
              <p className="text-sm leading-6 text-[#5f574f]">
                Start with these guest favourites curated by our concierge. Each article links to specialists, service menus, or
                curated itineraries.
              </p>
              <div className="grid gap-3">
                {ritualGuides.map((guide) => (
                  <Link
                    key={guide.title}
                    href={guide.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[#f1e4cf] bg-white/90 px-5 py-3 text-sm text-[#1f1a17] transition hover:border-[#c19a4a]"
                  >
                    <span className="font-medium">{guide.title}</span>
                    <span className="text-[#5f574f]">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Featured Stories</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Latest couture insights</h2>
              </div>
              <Link
                href="https://kprivesalon.com/blog/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Read More Articles ↗
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {featuredPosts.map((post) => (
                <article
                  key={post.title}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#f1e4cf] bg-white/85 shadow-[0_20px_52px_rgba(31,26,23,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_64px_rgba(31,26,23,0.16)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={post.cover}
                      alt={post.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/25 to-black/60 opacity-0 transition duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-4 left-4 rounded-full bg-black/45 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/85">
                      {post.readTime}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between space-y-5 p-6">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#c19a4a]">
                        {post.author} • {post.date}
                      </p>
                      <h3 className="text-lg font-semibold text-[#1f1a17]">{post.title}</h3>
                      <p className="text-sm leading-6 text-[#5f574f]">{post.excerpt}</p>
                    </div>
                    <Link
                      href={post.href}
                      {...((post.external ?? post.href.startsWith("http"))
                        ? { target: "_blank", rel: "noreferrer" as const }
                        : {})}
                      className="inline-flex items-center text-sm font-semibold text-[#c19a4a] transition hover:text-[#a98140]"
                    >
                      Continue Reading<span className="ml-2 text-base">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-6xl space-y-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">Categories</p>
                <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Explore the Privé edit</h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-[#6f655c]">
                Browse by theme to build your rituals—whether it is bridal, glow lab skincare, keratin couture, or PMU artistry.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {blogCategories.map((category) => (
                <div
                  key={category.label}
                  className="rounded-3xl border border-[#f1e4cf] bg-white/85 p-6 text-sm leading-6 text-[#5f574f] shadow-[0_18px_46px_rgba(31,26,23,0.1)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#c19a4a]">{category.label}</p>
                  <p className="mt-3">{category.description}</p>
                  <Link
                    href="https://kprivesalon.com/blog/"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center text-sm font-semibold text-[#c19a4a] transition hover:text-[#a98140]"
                  >
                    View Stories<span className="ml-2 text-base">→</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-24 sm:px-12 lg:px-24">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-3xl text-[#1f1a17] sm:text-4xl">Want your celebration featured?</h2>
            <p className="mt-4 text-sm leading-6 text-[#5f574f]">
              Share your K Privé story—bridal transformations, glow lab journeys, or squad visits. Our editorial team will reach out
              to capture the details.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="mailto:kprive.mumbai@gmail.com?subject=Feature%20My%20Priv%C3%A9%20Story"
                className="inline-flex items-center justify-center rounded-full border border-[#c19a4a]/40 bg-[#c19a4a] px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c19a4a] hover:bg-[#d7b56a]"
              >
                Submit Your Story
              </Link>
              <Link
                href="/book-a-visit"
                className="inline-flex items-center justify-center rounded-full border border-[#e6dccb] px-6 py-3 text-sm font-semibold text-[#5f574f] transition hover:border-[#c19a4a] hover:text-[#c19a4a]"
              >
                Plan A Visit
              </Link>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-[#b59c7a]">New stories every week • Concierge curated</p>
          </div>
        </section>
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
