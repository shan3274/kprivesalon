import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { BookVisitModal } from "@/components/BookVisitModal";
import { ReelMarquee } from "@/components/ReelMarquee";
import { AboutSection } from "@/components/sections/AboutSection";
import { BranchesSection } from "@/components/sections/BranchesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import {
  HERO_AUTOPLAY_DELAY,
  branches,
  contactChannels,
  heroSlides,
  navLinks,
  quickLinks,
  services,
  signatureHighlights,
  reelHighlights,
  socialLinks,
} from "@/data/home";

const bookingTimeSlots = [
  "10:00 AM – 12:00 PM",
  "12:00 PM – 2:00 PM",
  "2:00 PM – 4:00 PM",
  "4:00 PM – 6:00 PM",
  "6:00 PM – 8:00 PM",
];

const branchLocations = branches.map((branch) => branch.name);

const conciergePhone =
  contactChannels.find((channel) => channel.label === "Concierge")?.value ?? "+91 91361 26644";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent text-[#1f1a17]">
      <div className="pointer-events-none absolute inset-x-0 top-[-18rem] -z-10 h-[28rem] bg-gradient-to-b from-[#fdf7ec] via-[#f7efe1] to-transparent" />
      <div className="pointer-events-none absolute right-[-12%] top-1/4 -z-10 h-72 w-72 rounded-full bg-[#c19a4a]/18 blur-3xl" />
      <div className="pointer-events-none absolute left-[-18%] bottom-[-6rem] -z-10 h-96 w-96 rounded-full bg-[#f5e6cf] blur-3xl" />

      <Header navLinks={navLinks} />
      <BookVisitModal
        locations={branchLocations}
        timeSlots={bookingTimeSlots}
        conciergePhone={conciergePhone}
      />

      <main className="pt-32 sm:pt-36 lg:pt-40">
        <HeroCarousel slides={heroSlides} autoplayDelay={HERO_AUTOPLAY_DELAY} />
  <ReelMarquee reels={reelHighlights} />
        <AboutSection />
        <ServicesSection services={services} />
        <HighlightsSection highlights={signatureHighlights} />
        <OffersSection />
        <BranchesSection branches={branches} />
        <ContactSection contactChannels={contactChannels} socialLinks={socialLinks} />
      </main>

      <Footer quickLinks={quickLinks} />
    </div>
  );
}
