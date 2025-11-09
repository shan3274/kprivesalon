# K Privé Salon Web Experience

A premium, light editorial marketing site for [K Privé Salon](https://kprivesalon.com) built with **Next.js 15** (App Router) and **Tailwind CSS**. The multi-page experience delivers luxury salon services through refined UX, concierge-focused storytelling, dynamic service detail pages, and seamless booking integration.

## ✨ Features

- **Dynamic Service Pages** – Individual routes for each signature service (Hair Couture, Skincare Rituals, Nail Artistry, Bridal Studio, Texture & Repair, Permanent Makeup) with rich details, pricing, ritual flows, FAQs, and add-on options.
- **Premium Branding** – Editorial-grade typography, refined colour palette (`#c19a4a` gold accents), smooth animations, and responsive design across all breakpoints.
- **Concierge-Focused CTAs** – Prominent calls-to-action for booking, contacting concierge, and exploring offers; modal-based booking experience.
- **Multi-Route Structure** – Home, Services, Service Details, Offers, Gallery, Rate Card, Branches, Blog, Blog Articles, Contact, and About pages.
- **Auto-Playing Reel Marquee** – Curated video carousel showcasing salon highlights with smooth scroll and hover pause.
- **SEO & Metadata** – Automatic metadata generation per page with canonical URLs and Open Graph support.

## 🛠️ Tech Stack

- **Next.js 15** – App Router with TypeScript and Server Components
- **Tailwind CSS 3** – Custom theming with premium colour palette
- **React 18** – Client-side interactivity (modals, carousels, video autoplay)
- **ESLint** – Next.js shareable config for code quality

## 📦 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page with hero, services, offers, branches
│   ├── services/
│   │   ├── page.tsx                # Services overview
│   │   └── [slug]/page.tsx         # Dynamic service detail pages
│   ├── about/page.tsx              # About the salon
│   ├── offers/page.tsx             # Seasonal offers & memberships
│   ├── gallery/page.tsx            # Visual gallery with reel strip
│   ├── rate-card/page.tsx          # Pricing & service suites
│   ├── our-branches/page.tsx       # Branch locations & info
│   ├── blog/
│   │   ├── page.tsx                # Blog landing
│   │   └── [slug]/page.tsx         # Individual blog articles
│   ├── contact/page.tsx            # Contact form & concierge info
│   ├── book-a-visit/page.tsx       # Booking experience
│   ├── layout.tsx                  # Global layout & metadata
│   └── globals.css                 # Premium palette & animations
├── components/
│   ├── Header.tsx                  # Navigation & branding
│   ├── Footer.tsx                  # Quick links & socials
│   ├── HeroCarousel.tsx            # Auto-rotating hero slides
│   ├── BookVisitModal.tsx          # Booking modal experience
│   ├── ReelMarquee.tsx             # Auto-scrolling video showcase
│   └── sections/                   # Reusable section components
│       ├── ServicesSection.tsx
│       ├── OffersSection.tsx
│       ├── BranchesSection.tsx
│       └── ...others
└── data/
    └── home.ts                     # Centralized content data, serviceDetails, types
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (with npm)

### Installation

```bash
git clone https://github.com/shan3274/kprivesalon.git
cd kprivesalon
npm install
```

### Development

```bash
npm run dev
# Visit http://localhost:3000
```

Hot reload enabled—edit files and see changes instantly.

### Production Build

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

Runs ESLint to ensure code quality and Next.js best practices.

## 📋 Available Routes

| Route | Purpose |
|-------|---------|
| `/` | Landing page with hero carousel, services overview, offers, branches |
| `/services` | Full services menu with cards linking to detail pages |
| `/services/[slug]` | Dynamic detail pages for each service (Hair Couture, Skincare, etc.) |
| `/about` | Salon story and philosophy |
| `/offers` | Membership tiers, seasonal promotions, and group packages |
| `/gallery` | Visual showcase with reel carousel |
| `/rate-card` | Detailed pricing across service suites and add-ons |
| `/our-branches` | Branch locations, concierge info, travel notes |
| `/blog` | Blog landing with featured articles |
| `/blog/[slug]` | Individual blog articles (e.g., bridal prep guides) |
| `/contact` | Contact form, concierge phone, email, social links |
| `/book-a-visit` | Time-based booking modal with branch selection |

## 🎨 Design Highlights

- **Colour Palette:**
  - Primary Gold: `#c19a4a`
  - Warm Cream: `#fdf7ec`
  - Deep Brown: `#1f1a17`
  - Accent: `#e6dccb`
- **Typography:**
  - Display: Playfair Display (headings)
  - Body: Manrope (UI, copy)
- **Animations:** Smooth transitions, hover effects, auto-scroll marquee, modal reveal
- **Responsive:** Mobile-first design optimized for xs, sm, md, lg, xl, 2xl breakpoints

## 📝 Content Management

All text, links, pricing, and metadata live in `src/data/home.ts`:

```typescript
export const services: ServiceItem[] = [
  {
    title: "Hair Couture",
    description: "...",
    href: "/services/hair-couture",
    slug: "hair-couture",
    externalHref: "...",
  },
  // ... more services
];

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "hair-couture",
    name: "Hair Couture",
    headline: "...",
    summary: "...",
    heroMedia: { type: "video", src: "..." },
    highlights: [...],
    offerings: [...],
    ritualFlow: [...],
    addOns: [...],
    faqs: [...],
  },
  // ... more services
];
```

To update content, edit `src/data/home.ts` and the changes reflect across all pages automatically.

## 🔄 Dynamic Service Detail Pages

Each service (e.g., Hair Couture, Skincare Rituals) now has a dedicated detail page:

- **Hero Section** – Service headline, summary, media (video or image), and CTAs
- **Why Guests Choose** – Highlights section showcasing key differentiators
- **Service Offerings** – Menu items with duration, description, and pricing
- **Ritual Flow** – Step-by-step walkthrough of the experience
- **Add-On Indulgences** – Optional enhancements (e.g., bonus treatments)
- **FAQs** – Collapsible Q&A addressing common questions
- **Concierge CTAs** – Book, call, or explore related services

Pages are pre-built at compile time using `generateStaticParams()` for fast performance.

## 🌐 SEO & Metadata

- Auto-generated `<title>`, `<meta description>`, and Open Graph tags per page
- Canonical URLs for all routes to prevent duplicate content
- Structured metadata for service detail pages using `generateMetadata()`
- Mobile viewport and charset configured globally

## ♿ Accessibility

- Semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- High-contrast colour palette for readability
- Focus states on interactive elements
- `alt` text on all images; transcripts encouraged for video content
- ARIA attributes where needed (e.g., modals)

## 🚢 Deployment

Production-ready for **Vercel**, **Netlify**, or any Node-based host.

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
# Follow prompts; auto-deploys on git push
```

### Other Hosts

```bash
npm run build
npm start
# Ensure Node.js 18+ is available in your environment
```

## 🤝 Contributing

To add new features or pages:

1. Create a new route under `src/app/[route]/page.tsx`
2. Add corresponding data to `src/data/home.ts`
3. Run `npm run lint` to validate
4. Test locally with `npm run dev`
5. Commit and push changes

## 📞 Support

For questions or enhancements:
- Email: concierge@kprivesalon.com
- Phone: +91 91361 26644
- Visit: www.kprivesalon.com

---

**Built with ❤️ for K Privé Salon's guests and team.**
