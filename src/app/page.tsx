import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { BookVisitModal } from "@/components/BookVisitModal";
import { ReelMarquee } from "@/components/ReelMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { BookingCTASection } from "@/components/sections/BookingCTASection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { ProductListSection } from "@/components/sections/ProductListSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import {
  HERO_AUTOPLAY_DELAY,
  heroSlides,
  navLinks,
  reelHighlights,
} from "@/data/home";
import { homepageContent } from "@/data/homepageContent";
// Product showcase handled inside ProductListSection (uses retail JSON)

const bookingTimeSlots = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
];

const branchLocations = homepageContent.branches.map((branch) => branch.name);

const conciergePhone =
  homepageContent.contactCards.find((channel) => channel.rawTel)?.rawTel ?? "+919136126644";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />
      <BookVisitModal
        locations={branchLocations}
        timeSlots={bookingTimeSlots}
        conciergePhone={conciergePhone}
      />

      <main className="pt-0">
        <HeroCarousel slides={heroSlides} autoplayDelay={HERO_AUTOPLAY_DELAY} />
        <BookingCTASection />
        <ProductListSection />
        <ReelMarquee reels={reelHighlights} />
        <AboutSection about={homepageContent.about} />
        <ServicesSection services={homepageContent.servicesCarousel} />
        <HighlightsSection newServices={homepageContent.newServices} />
        <OffersSection offer={homepageContent.offers} />
        <BranchesSection branches={homepageContent.branches} />
        <ContactSection
          ctas={homepageContent.ctas}
          contactCards={homepageContent.contactCards}
          socialLinks={homepageContent.socialLinks}
        />
      </main>

      <Footer quickLinks={homepageContent.quickLinks} openingHours={homepageContent.openingHours} />
    </div>
  );
}
