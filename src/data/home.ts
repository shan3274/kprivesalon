export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type CtaLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type HeroSlideBase = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: CtaLink;
  secondaryCta?: CtaLink;
  stats?: Array<{ label: string; value: string }>;
};

export type HeroContentSlide = HeroSlideBase & {
  type: "content";
  background?: "light" | "neutral";
};

export type HeroVideoSlide = HeroSlideBase & {
  type: "video";
  src: string;
  poster?: string;
};

export type HeroImageSlide = HeroSlideBase & {
  type: "image";
  src: string;
};

export type HeroSlide = HeroContentSlide | HeroVideoSlide | HeroImageSlide;

export const HERO_AUTOPLAY_DELAY = 7000;

export const navLinks: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Rate Card", href: "/rate-card" },
  { label: "Our Branches", href: "/our-branches" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const heroSlides: HeroSlide[] = [
  {
    type: "content",
    background: "light",
    eyebrow: "Privé Squad Indulgence",
    title: "Pamper your crew with couture rituals and tiered savings.",
    description:
      "Arrive as a duo, trio, or full bridal brigade—our concierge amplifies every visit with private suites, glow lab rituals, and editorial finishing. Larger groups unlock richer privileges across Mumbai's most luxurious salons.",
    cta: {
      label: "Book The Squad Experience",
      href: "/book-a-visit",
    },
    secondaryCta: {
      label: "Call The Concierge",
      href: "tel:+919136126644",
    },
    stats: [
      { label: "Come as 2", value: "Save 20%" },
      { label: "Come as 3", value: "Save 30%" },
      { label: "Bring 4+", value: "Save 40%" },
    ],
  },
  {
    type: "video",
    src: "https://www.pexels.com/download/video/3997198/",
    poster:
      "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1",
    eyebrow: "Signature Glow Lab",
    title: "Immersive scalp-to-skin luminosity ritual",
    description:
      "Indulge in a sensorial cleansing, oxygenation, and lymphatic massage sequence that awakens a runway glow in under 75 minutes.",
    cta: {
      label: "Book Glow Ritual",
      href: "https://kprivesalon.com/skin-care-services/",
      external: true,
    },
  },
  {
    type: "video",
    src: "https://www.pexels.com/download/video/3997026/",
    poster:
      "https://images.pexels.com/photos/1654834/pexels-photo-1654834.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1",
    eyebrow: "Keratin + Colour Command",
    title: "High-gloss keratin smoothing with couture toning",
    description:
      "Protect integrity with bond-building therapy followed by glass-like finishing, tailored by our creative colour directors.",
    cta: {
      label: "Design Your Look",
      href: "https://kprivesalon.com/hair-care/",
      external: true,
    },
  },
  {
    type: "image",
    src: "https://images.pexels.com/photos/331989/pexels-photo-331989.jpeg?auto=compress&cs=tinysrgb&w=1920",
    eyebrow: "Bridal Atelier",
    title: "Destination-ready bridal couture suites",
    description:
      "Dedicated bridal command collaboratives choreograph multi-day celebrations, from pre-wedding rituals to aisle-ready artistry.",
    cta: {
      label: "Explore Bridal Studio",
      href: "https://kprivesalon.com/bridal-services/",
      external: true,
    },
  },
  {
    type: "image",
    src: "https://images.pexels.com/photos/1319462/pexels-photo-1319462.jpeg?auto=compress&cs=tinysrgb&w=1920",
    eyebrow: "Privé Membership",
    title: "Indulgent nail artistry & concierge reservations",
    description:
      "Priority access to Japanese gel artistry, spa pedicures, and VIP booking windows curated just for our inner circle.",
    cta: {
      label: "View Membership Offers",
      href: "https://kprivesalon.com/offers/",
      external: true,
    },
  },
];

export type ServiceItem = {
  title: string;
  description: string;
  href: string;
  slug: string;
  externalHref?: string;
};

export const services: ServiceItem[] = [
  {
    title: "Hair Couture",
    description:
      "Couture haircuts, global colour artistry, keratin smoothing, and red carpet styling tailored by master stylists.",
    href: "/services/hair-couture",
    slug: "hair-couture",
    externalHref: "https://kprivesalon.com/hair-care/",
  },
  {
    title: "Skincare Rituals",
    description:
      "Advanced facials, dermal therapies, and glow-enhancing treatments that fuse science with indulgence.",
    href: "/services/skincare-rituals",
    slug: "skincare-rituals",
    externalHref: "https://kprivesalon.com/skin-care-services/",
  },
  {
    title: "Nail Artistry",
    description:
      "Editorial nail couture, Japanese gel art, and impeccable detailing for statement-ready hands and feet.",
    href: "/services/nail-artistry",
    slug: "nail-artistry",
    externalHref: "https://kprivesalon.com/nail-art-south-bomaby/",
  },
  {
    title: "Luxury Bridal Studio",
    description:
      "Bespoke bridal looks, pre-bridal rituals, and concierge styling crafted for destination celebrations.",
    href: "/services/luxury-bridal-studio",
    slug: "luxury-bridal-studio",
    externalHref: "https://kprivesalon.com/bridal-services/",
  },
  {
    title: "Texture & Repair",
    description:
      "Signature keratin, bond rebuilding therapies, and scalp rejuvenation designed for lasting strength and shine.",
    href: "/services/texture-and-repair",
    slug: "texture-and-repair",
    externalHref: "https://kprivesalon.com/hair-care/",
  },
  {
    title: "Permanent Makeup",
    description:
      "Precision microblading, lip blushing, and bespoke enhancements delivered by medical-grade specialists.",
    href: "/services/permanent-makeup",
    slug: "permanent-makeup",
    externalHref: "https://kprivesalon.com/permanent-makeup-service-pmu/",
  },
];

type ServiceMedia =
  | { type: "video"; src: string; poster?: string }
  | { type: "image"; src: string };

export type ServiceOffering = {
  name: string;
  description: string;
  duration?: string;
  price?: string;
};

export type ServiceHighlight = {
  title: string;
  description: string;
};

export type ServiceRitualStep = {
  title: string;
  description: string;
};

export type ServiceAddOn = {
  title: string;
  description: string;
  price?: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceDetail = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  heroMedia: ServiceMedia;
  highlights: ServiceHighlight[];
  offerings: ServiceOffering[];
  ritualFlow: ServiceRitualStep[];
  addOns: ServiceAddOn[];
  faqs: ServiceFaq[];
  externalHref?: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "hair-couture",
    name: "Hair Couture",
    headline: "Couture cuts, colour contouring, and keratin glossing choreographed by creative directors.",
    summary:
      "Our couture collective blends precision cutting, dimensional colour design, and integrity-first smoothing so hair moves with ease through every celebration.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3997173/",
      poster: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Editorial Consultations",
        description: "We begin with face-framing analysis, lifestyle cues, and fabric styling references to tailor the final silhouette.",
      },
      {
        title: "Integrity Preserved",
        description: "Bond-building, metal detox, and hydration infusions are layered through every colour or smoothing service.",
      },
      {
        title: "Runway Finishing",
        description: "Expect velvety, camera-ready finishes customised to your event wardrobe and reveal moments.",
      },
    ],
    offerings: [
      {
        name: "Signature Haircut & Finish",
        description: "Precision cutting, luxury cleanse rituals, and couture blow-dry styling with product customisation.",
        duration: "60 mins",
        price: "₹2,900+",
      },
      {
        name: "Global Colour + Gloss",
        description: "Dimensional colour contouring paired with gloss toning and bond therapy for reflective sheen.",
        duration: "2 hrs",
        price: "₹6,500+",
      },
      {
        name: "Keratin Couture Smoothing",
        description: "Integrity-first smoothing sequence for frizz control and fluid movement lasting up to 5 months.",
        duration: "2.5 hrs",
        price: "₹10,500+",
      },
      {
        name: "Event Styling & Blowdry",
        description: "Red carpet finishing with hot tool artistry and accessory placement tailored to your celebration.",
        duration: "75 mins",
        price: "₹2,400+",
      },
    ],
    ritualFlow: [
      {
        title: "Consultation + Scalp Diagnosis",
        description: "Creative directors evaluate scalp health, density, and styling goals to design your couture plan.",
      },
      {
        title: "Signature Cleansing Ceremony",
        description: "Essential oil steam, scalp brushing, and bond-boosting cleanses prep hair for transformation.",
      },
      {
        title: "Artistry In Motion",
        description: "Precision cutting, colour contour mapping, or keratin smoothing performed with editorial techniques.",
      },
      {
        title: "Reveal & Styling Coaching",
        description: "We tailor aftercare, product layering, and styling tips to keep the finish effortless at home.",
      },
    ],
    addOns: [
      {
        title: "Bond Therapy Boost",
        description: "Targeted integrity infusion for coloured or sensitised hair.",
        price: "₹1,900",
      },
      {
        title: "Scalp Detox Prelude",
        description: "Mineral and product build-up removal before colour or smoothing.",
        price: "₹1,400",
      },
      {
        title: "Express Styling Changeover",
        description: "Second-day look refresh for events or shoots.",
        price: "₹3,200",
      },
    ],
    faqs: [
      {
        question: "How long before an event should I schedule colour?",
        answer:
          "Book colour contouring at least two weeks prior so tones settle perfectly. We include a gloss refresh closer to the celebration if required.",
      },
      {
        question: "Is keratin couture safe for coloured hair?",
        answer:
          "Yes. Our formula is low-fume and layered with bond therapy to protect vibrancy while delivering high-gloss smoothness.",
      },
      {
        question: "Can I reserve the same stylist for travel appointments?",
        answer:
          "Concierge coordinates on-location or hotel suite styling with your preferred creative director, subject to availability.",
      },
    ],
    externalHref: "https://kprivesalon.com/hair-care/",
  },
  {
    slug: "skincare-rituals",
    name: "Skincare Rituals",
    headline: "Clinical-grade facials layered with lymphatic sculpting and sensorial calm.",
    summary:
      "Glow Lab treatments combine dermatology-grade technology, ancestral massage techniques, and aromatic rituals to awaken glass skin.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3997800/",
      poster: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Custom Prescriptions",
        description: "Each ritual is calibrated after a digital skin analysis and consultation with our clinical allies.",
      },
      {
        title: "Multi-Sensorial Flow",
        description: "Expect aromatherapy, cryo-globes, and sound therapy layered through your treatment.",
      },
      {
        title: "Post-Care Concierge",
        description: "We design at-home aftercare with global cosmeceuticals delivered directly to you.",
      },
    ],
    offerings: [
      {
        name: "Signature Glow Facial",
        description: "Deep cleanse, enzyme exfoliation, lymphatic massage, and LED dome for lasting luminosity.",
        duration: "75 mins",
        price: "₹5,200",
      },
      {
        name: "Hydra-Infusion Therapy",
        description: "Vacuum extraction, hyaluronic infusion, and oxygen spray for intense hydration.",
        duration: "90 mins",
        price: "₹6,500",
      },
      {
        name: "Dermal Reset Peel",
        description: "Clinical resurfacing with antioxidant layering and LED calm down sequence.",
        duration: "60 mins",
        price: "₹4,800",
      },
      {
        name: "Bridal Glow Sequence",
        description: "Three-part ritual across four weeks to refine texture and boost elasticity pre-celebration.",
        duration: "3 visits",
        price: "₹18,000",
      },
    ],
    ritualFlow: [
      {
        title: "Digital Skin Diagnostic",
        description: "We analyse hydration, pigmentation, and elasticity before crafting your ritual.",
      },
      {
        title: "Cleanse & Prep",
        description: "Gua sha cleansing, herbal steam, and enzyme resurfacing prepare skin for active infusion.",
      },
      {
        title: "Clinical Therapy",
        description: "Depending on goals, we layer hydra-dermabrasion, LED, microcurrent, or oxygen infusion.",
      },
      {
        title: "Sculpt & Seal",
        description: "Lymphatic massage, cryo-compresses, and ceramide veils restore calm and glow.",
      },
    ],
    addOns: [
      {
        title: "LED Dome Enhancement",
        description: "Wavelengths targeted for acne, ageing, or redness concerns.",
        price: "₹1,200",
      },
      {
        title: "Eye Sculpt Ritual",
        description: "Microcurrent lift and collagen mask for bright, lifted contours.",
        price: "₹1,100",
      },
      {
        title: "Neck & Décolleté Renewal",
        description: "Firming peel and massage sequence extending glow beyond the face.",
        price: "₹1,500",
      },
    ],
    faqs: [
      {
        question: "How often should I book a Glow Lab facial?",
        answer:
          "For maintained luminosity, book every 4-6 weeks. Bridal timelines can condense into a trilogy customised by our specialists.",
      },
      {
        question: "Can you customise for sensitive skin?",
        answer:
          "Absolutely. We rely on barrier-safe actives and adjust protocols instantly if sensitivity arises.",
      },
      {
        question: "Do you support acne care?",
        answer:
          "Yes. Clinical allies build acne protocols blending LED blue light, detox masks, and home-care scripts.",
      },
    ],
    externalHref: "https://kprivesalon.com/skin-care-services/",
  },
  {
    slug: "nail-artistry",
    name: "Nail Artistry",
    headline: "Japanese gel artistry, couture chrome finishes, and immaculate detailing.",
    summary:
      "Privé Nail Atelier crafts sculpted manicures, velvet chrome overlays, and signature embellishments with uncompromising perfection.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3996971/",
      poster: "https://images.pexels.com/photos/331989/pexels-photo-331989.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Japanese Gel Masters",
        description: "Certified artists sculpt nails with strengthening bases that protect natural nails.",
      },
      {
        title: "Custom Palette Studio",
        description: "Hundreds of chrome, velvet, and glass finishes curated seasonally from Tokyo and Seoul.",
      },
      {
        title: "Touch-Up Concierge",
        description: "Complimentary 10-day touch-up for members and referrals keeps sets immaculate.",
      },
    ],
    offerings: [
      {
        name: "Japanese Gel Manicure",
        description: "Strength-building base, sculpted apex, and couture finish of your choice.",
        duration: "75 mins",
        price: "₹2,800",
      },
      {
        name: "Luxury Spa Pedicure",
        description: "Aroma soak, exfoliation, callus smoothing, and reflexology massage with your chosen finish.",
        duration: "70 mins",
        price: "₹2,400",
      },
      {
        name: "Privé Nail Couture",
        description: "Editorial nail art with crushed foil, embellishments, or hand-painted detailing.",
        duration: "90 mins",
        price: "₹3,600+",
      },
      {
        name: "PMU Brow & Nail Duo",
        description: "Pair your manicure with brow lamination or PMU refinement for a cohesive glow.",
        duration: "2 hrs",
        price: "₹5,400",
      },
    ],
    ritualFlow: [
      {
        title: "Consultation & Moodboard",
        description: "Artists study your wardrobe and inspiration to design shape, palette, and finish.",
      },
      {
        title: "Nourish & Prep",
        description: "Cuticle detailing, nail shaping, and targeted treatments nourish the natural nail.",
      },
      {
        title: "Artistry Stage",
        description: "Layering of bases, pigment, chrome, or art details with meticulous curing and sealing.",
      },
      {
        title: "Aftercare Coaching",
        description: "We share at-home hydration tips and provide travel-safe cuticle oil for daily lustre.",
      },
    ],
    addOns: [
      {
        title: "Chrome / Velvet Overlay",
        description: "Choose from iridescent chrome or plush velvet mattes.",
        price: "₹600",
      },
      {
        title: "Hand Elixir Ritual",
        description: "Hot oil massage and firming mask for youthful hands.",
        price: "₹850",
      },
      {
        title: "10-Day Concierge Touch-Up",
        description: "Complimentary for members; ₹700 for guests needing chip fixes.",
        price: "₹700",
      },
    ],
    faqs: [
      {
        question: "Will Japanese gel damage my natural nails?",
        answer:
          "Our strengthening bases are removed with zero drills and protect the natural nail, leaving it healthier after each set.",
      },
      {
        question: "Do you offer extensions?",
        answer:
          "Yes, sculpting gel extensions are available for length; we customise tips to your finger shape for a natural look.",
      },
      {
        question: "Can I coordinate bridal nail parties?",
        answer:
          "Absolutely. Reserve the nail studio for group rituals with private refreshments and concierge photography.",
      },
    ],
    externalHref: "https://kprivesalon.com/nail-art-south-bomaby/",
  },
  {
    slug: "luxury-bridal-studio",
    name: "Luxury Bridal Studio",
    headline: "Destination-ready bridal artistry with private suites and concierge choreography.",
    summary:
      "Our bridal command handles every reveal—from pre-wedding rituals and rehearsal trials to aisle-ready artistry and after-party transformations.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3997030/",
      poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Concierge Command",
        description: "Dedicated planners coordinate artists, suites, refreshments, and travel for every ceremony.",
      },
      {
        title: "Private Bridal Suites",
        description: "Soundproof suites with curated lighting, aroma teas, and reveal mirrors reserved just for you.",
      },
      {
        title: "Travel-Ready Teams",
        description: "On-location glam squads available across India and overseas with complete logistics support.",
      },
    ],
    offerings: [
      {
        name: "Bridal Trial Day",
        description: "Full look rehearsal with makeup, hair, draping, and accessory placement captured on camera.",
        duration: "Half day",
        price: "₹8,500",
      },
      {
        name: "Wedding Day Artistry",
        description: "Ceremony and changeover looks with senior artists, concierge touch-ups, and reveal coordination.",
        duration: "Full day",
        price: "₹28,000",
      },
      {
        name: "Destination Glam Squad",
        description: "Multi-day travel-ready team including hairstylists, makeup artists, and concierge assistants.",
        duration: "Multi-day",
        price: "On request",
      },
      {
        name: "Pre-Bridal Ritual Suite",
        description: "Glow facials, body polishing, and signature hair rituals sequenced over three visits.",
        duration: "3 sessions",
        price: "₹19,500",
      },
    ],
    ritualFlow: [
      {
        title: "Vision Consultation",
        description: "We decode your ceremonies, wardrobe, and moodboards to align artists and timelines.",
      },
      {
        title: "Trial & Calibration",
        description: "Rehearsal day perfects makeup, hair, drape, and accessories while capturing video references.",
      },
      {
        title: "Event-Day Choreography",
        description: "Artists arrive early to prep suites, manage changeovers, and coordinate reveal cues with your planner.",
      },
      {
        title: "Aftercare & Extensions",
        description: "Post-wedding glow facials, keratin refreshers, and concierge scheduling keep the celebration going.",
      },
    ],
    addOns: [
      {
        title: "Travel Concierge",
        description: "Logistics planning, visa documentation, and kit customs for destination weddings.",
        price: "On request",
      },
      {
        title: "Grooming Suite",
        description: "Dedicated artist and suite for the groom and entourage.",
        price: "₹9,500",
      },
      {
        title: "Reveal Photography Liaison",
        description: "Concierge works with your photographer for seamless reveal shots and lighting.",
        price: "₹4,500",
      },
    ],
    faqs: [
      {
        question: "Can you manage multi-city weddings?",
        answer:
          "Yes, bridal command builds itineraries across cities with travel buffers, duplicate kits, and artist rotations.",
      },
      {
        question: "How many people can the bridal suite host?",
        answer:
          "Up to six guests comfortably with staggered artistry. For larger brigades we allocate adjoining suites.",
      },
      {
        question: "Do you offer concierge gifting?",
        answer:
          "Yes, we curate pre-function pamper kits and night-before turndown gifts on request.",
      },
    ],
    externalHref: "https://kprivesalon.com/bridal-services/",
  },
  {
    slug: "texture-and-repair",
    name: "Texture & Repair",
    headline: "Strengthen, hydrate, and revive scalp-to-strand integrity with targeted rituals.",
    summary:
      "Texture & Repair rituals blend steam infusions, bond rebuilding, and scalp therapy to restore hair resilience after colour or environmental stress.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3997183/",
      poster: "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Holistic Diagnostics",
        description: "Trichology-led scalp scans evaluate density, flaking, and sensitivity before we begin.",
      },
      {
        title: "Multi-Layered Therapy",
        description: "Expect detox, bond rebuild, and lipid restoration layered with steam pods and massage.",
      },
      {
        title: "Aftercare Scripting",
        description: "We design at-home regimens with weekly check-ins to track progress.",
      },
    ],
    offerings: [
      {
        name: "Scalp Detox Ritual",
        description: "Exfoliating mask, micro-mist steam, and tonic infusion to reset the scalp biome.",
        duration: "60 mins",
        price: "₹3,200",
      },
      {
        name: "Bond Rebuild Therapy",
        description: "Intensive bond-building cocktail sealed with steam and nano-mist hydration.",
        duration: "75 mins",
        price: "₹3,900",
      },
      {
        name: "Texture Revival",
        description: "Curl defining or smooth polishing with custom product layering and coaching.",
        duration: "90 mins",
        price: "₹4,800",
      },
      {
        name: "Keratin + Repair Duo",
        description: "Signature keratin smoothing combined with bond therapy for maximum shine.",
        duration: "2.5 hrs",
        price: "₹11,500+",
      },
    ],
    ritualFlow: [
      {
        title: "Scalp Mapping",
        description: "High-definition camera reveals scalp condition and guides treatment selection.",
      },
      {
        title: "Purify & Prime",
        description: "Detox cleanse with scalp brushing, charcoal masks, and ozone steam.",
      },
      {
        title: "Repair Infusion",
        description: "Bond rebuilders, amino acid serums, or keratin infusions applied with precise sectioning.",
      },
      {
        title: "Finish & Plan",
        description: "Blow-dry or curl styling followed by personalised home-care plan and nutrition notes.",
      },
    ],
    addOns: [
      {
        title: "LED Scalp Therapy",
        description: "Red light to stimulate circulation and soothe sensitivity.",
        price: "₹950",
      },
      {
        title: "Olaplex Shot",
        description: "Extra dose of bond builder for chemically treated hair.",
        price: "₹850",
      },
      {
        title: "Aroma Steam Meditation",
        description: "Guided breathing with aromatherapy while treatments process.",
        price: "₹600",
      },
    ],
    faqs: [
      {
        question: "Is the scalp detox safe for colour-treated hair?",
        answer:
          "Yes, we customise exfoliants and tonics to protect colour while removing buildup and restoring balance.",
      },
      {
        question: "How soon after colouring can I book repair therapy?",
        answer:
          "Book immediately after colour to lock in strength. Bond rebuild therapies are designed to accompany colour services.",
      },
      {
        question: "Do you have solutions for hair fall?",
        answer:
          "Our trichology partners create multi-session plans targeting scalp health, nutrition, and lifestyle habits.",
      },
    ],
    externalHref: "https://kprivesalon.com/hair-care/",
  },
  {
    slug: "permanent-makeup",
    name: "Permanent Makeup",
    headline: "Hyper-realistic brows, lip blush, and PMU refinement by medical-grade specialists.",
    summary:
      "Our clinical allies deliver natural-looking enhancements with medical-grade pigments, ensuring refined symmetry and long-lasting confidence.",
    heroMedia: {
      type: "video",
      src: "https://www.pexels.com/download/video/3997802/",
      poster: "https://images.pexels.com/photos/3993115/pexels-photo-3993115.jpeg?auto=compress&cs=tinysrgb&w=1920&dpr=1",
    },
    highlights: [
      {
        title: "Medical Protocols",
        description: "Sterile environments, single-use cartridges, and dermatologist-approved pigments.",
      },
      {
        title: "Hyper-Real Design",
        description: "Brow mapping, undertone analysis, and digital simulations ensure bespoke results.",
      },
      {
        title: "Aftercare Concierge",
        description: "Healing balms, check-ins, and refinement visits keep the finish impeccable for months.",
      },
    ],
    offerings: [
      {
        name: "Nano Brows",
        description: "Feather-light hair strokes crafted to mimic natural density and flow.",
        duration: "2.5 hrs",
        price: "₹22,000",
      },
      {
        name: "Lip Blush",
        description: "Sheer wash of custom pigment that enhances shape and smooths texture.",
        duration: "2 hrs",
        price: "₹20,000",
      },
      {
        name: "Brow Lamination + PMU",
        description: "Combine lamination with PMU refinement for elevated definition.",
        duration: "2 hrs",
        price: "₹13,500",
      },
      {
        name: "Annual Refinement",
        description: "Refresh pigment and fine-tune symmetry after 12 months.",
        duration: "90 mins",
        price: "₹9,500",
      },
    ],
    ritualFlow: [
      {
        title: "Design Consultation",
        description: "We measure facial ratios, select pigment undertones, and sketch the ideal silhouette.",
      },
      {
        title: "Numbing & Prep",
        description: "Derm-grade anaesthetics ensure a calm, comfortable experience.",
      },
      {
        title: "Precision Artistry",
        description: "Single needle techniques layer pigment gradually for natural dimension.",
      },
      {
        title: "Aftercare & Refinement",
        description: "We provide healing balms, touch-up schedules, and check-ins to monitor settling.",
      },
    ],
    addOns: [
      {
        title: "Colour Theory Session",
        description: "Complimentary consult to test undertones and choose ideal shades.",
      },
      {
        title: "Brow Sculpting",
        description: "Threading or waxing to perfect shape before PMU application.",
        price: "₹650",
      },
      {
        title: "Healing Hydration Kit",
        description: "Medical-grade balm, SPF veil, and soothing mist for post-care.",
        price: "₹950",
      },
    ],
    faqs: [
      {
        question: "How long does the result last?",
        answer:
          "Typically 12-18 months depending on lifestyle and skin type. We recommend annual refinements to maintain definition.",
      },
      {
        question: "Is there downtime?",
        answer:
          "Minimal. Expect mild redness for 24 hours. Our aftercare kit accelerates healing and reduces flaking.",
      },
      {
        question: "Can I choose how soft or bold the finish looks?",
        answer:
          "Yes—we map multiple options during consultation and layer pigment gradually to achieve your preferred intensity.",
      },
    ],
    externalHref: "https://kprivesalon.com/permanent-makeup-service-pmu/",
  },
];

export const serviceDetailBySlug: Record<string, ServiceDetail> = serviceDetails.reduce(
  (accumulator, detail) => {
    accumulator[detail.slug] = detail;
    return accumulator;
  },
  {} as Record<string, ServiceDetail>,
);

export type SignatureHighlight = {
  title: string;
  description: string;
  href: string;
  tag?: string;
};

export const signatureHighlights: SignatureHighlight[] = [
  {
    title: "Microblading & Lip Blushing",
    description:
      "Newly launched PMU lab crafting hyper-realistic brows and plush lips with custom pigments and artistry.",
    tag: "New",
    href: "https://kprivesalon.com/permanent-makeup-service-pmu/",
  },
  {
    title: "Red Carpet Finishing",
    description:
      "Runway-approved blow-dries, event styling, and on-site glam squads available across South Mumbai.",
    href: "https://kprivesalon.com/services/",
  },
  {
    title: "Private Bridal Command",
    description:
      "Dedicated suites, travel-ready teams, and concierge scheduling for multi-day bridal experiences.",
    href: "https://kprivesalon.com/bridal-services/",
  },
];

export type ReelHighlight = {
  title: string;
  description: string;
  href: string;
  videoSrc: string;
  poster?: string;
  accent: string;
};

export const reelHighlights: ReelHighlight[] = [
  {
    title: "Privé Bridal Reveal",
    description: "Cinematic unveiling of a couture bridal look with on-location glam squad choreography.",
    href: "https://www.instagram.com/reel/DQYV0DLjFQd/",
    videoSrc: "https://www.pexels.com/download/video/3997030/",
    poster: "https://images.pexels.com/photos/3993308/pexels-photo-3993308.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#f8e8d0] via-[#f1d4c8] to-[#d5b6ff]",
  },
  {
    title: "Glow Lab Glass Skin",
    description: "LED-infused facial ritual layering lymphatic massage with oxygenating serums for glassy radiance.",
    href: "https://www.instagram.com/reel/DP8ZbzQj_aP/",
    videoSrc: "https://www.pexels.com/download/video/3997800/",
    poster: "https://images.pexels.com/photos/2799605/pexels-photo-2799605.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#ffe6d6] via-[#ffd0e1] to-[#c7e6ff]",
  },
  {
    title: "Keratin Couture Finish",
    description: "Precision contour cut followed by keratin glossing that moves effortlessly on the runway floor.",
    href: "https://www.instagram.com/reel/DP5g9hIjPZO/",
    videoSrc: "https://www.pexels.com/download/video/3997173/",
    poster: "https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#fdf4d8] via-[#f3d7c2] to-[#d4c1ff]",
  },
  {
    title: "Privé Nail Velvet",
    description: "Japanese gel artistry with chrome velvet overlays crafted for statement-ready hands.",
    href: "https://www.instagram.com/reel/DP28ZyqDN_E/",
    videoSrc: "https://www.pexels.com/download/video/3996971/",
    poster: "https://images.pexels.com/photos/331989/pexels-photo-331989.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#fff1e1] via-[#ffe2f1] to-[#d7e3ff]",
  },
  {
    title: "Destination Bridal Squad",
    description: "Multi-day bridal command squad choreographing aisle-to-after-party transformations.",
    href: "https://www.instagram.com/reel/DPA2nXDDx5_/",
    videoSrc: "https://www.pexels.com/download/video/3997183/",
    poster: "https://images.pexels.com/photos/973403/pexels-photo-973403.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#fbe8d8] via-[#fdded6] to-[#d2d5ff]",
  },
  {
    title: "Concierge Moments",
    description: "Inside look at our welcome rituals, aroma teas, and suite preparation minutes before guest arrival.",
    href: "https://www.instagram.com/reel/DO-yNk5j1QU/",
    videoSrc: "https://www.pexels.com/download/video/3997802/",
    poster: "https://images.pexels.com/photos/1654834/pexels-photo-1654834.jpeg?auto=compress&cs=tinysrgb&w=1200&dpr=1",
    accent: "from-[#fff2de] via-[#fde1f2] to-[#cadfff]",
  },
];

export type Branch = {
  name: string;
  address: string;
  phone: string;
  mapUrl: string;
  reviewUrl: string;
};

export const branches: Branch[] = [
  {
    name: "Gamdevi",
    address:
      "Shop No. 4A/4B, Geeta Smriti Building, Pandita Ramabai Marg, next to Bank of Baroda, Gamdevi, Mumbai 400007",
    phone: "+91 91361 26644",
    mapUrl: "https://g.co/kgs/VL8JbD6",
    reviewUrl: "https://g.page/r/CY8J5rBoGe4OEAE/review",
  },
  {
    name: "Pedder Road",
    address:
      "Ground Floor, Mitra Kunj, Shop No.1, Pedder Road, opposite Jaslok Hospital, Mumbai 400026",
    phone: "+91 95240 88088",
    mapUrl: "https://g.co/kgs/WT9N9ho",
    reviewUrl: "https://g.page/r/CWPWV1q3gSJbEAE/review",
  },
  {
    name: "PDP Garden",
    address:
      "Ground Floor, Burhani Mahal, Nepean Sea Road, opposite Priyadarshini Park, Mumbai 400006",
    phone: "+91 77000 05662",
    mapUrl: "https://g.co/kgs/2aDvHfX",
    reviewUrl: "https://g.page/r/CZ_smYjRzWyuEAE/review",
  },
  {
    name: "Petit Hall",
    address:
      "Shop No.3, Petit Hall Shopping Centre, 66 Nepean Sea Road, Vasant Vihar, Mumbai 400006",
    phone: "+91 90900 30358",
    mapUrl: "https://g.co/kgs/6BMH6Vr",
    reviewUrl: "https://g.page/r/CfBrFScgux7pEAE/review",
  },
  {
    name: "Agripada",
    address:
      "C1A Plot 20C, AnandRao Nair Road, next to BP Petrol Pump, Agripada, Mumbai Central 400011",
    phone: "+91 70303 01064",
    mapUrl: "https://g.co/kgs/q4aueEM",
    reviewUrl: "https://g.page/r/CTGw2Zpln6GJEAE/review",
  },
];

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export const contactChannels: ContactChannel[] = [
  {
    label: "Concierge",
    value: "+91 91361 26644",
    href: "tel:+919136126644",
  },
  {
    label: "Pedder Road",
    value: "+91 95240 88088",
    href: "tel:+919524088088",
  },
  {
    label: "Nepeansea Road (PDP)",
    value: "+91 77000 05662",
    href: "tel:+917700005662",
  },
  {
    label: "Nepeansea Road (Petit Hall)",
    value: "+91 90900 30358",
    href: "tel:+919090030358",
  },
  {
    label: "Agripada",
    value: "+91 70303 01064",
    href: "tel:+917030301064",
  },
  {
    label: "Email",
    value: "kprive.mumbai@gmail.com",
    href: "mailto:kprive.mumbai@gmail.com",
  },
];

export type QuickLink = {
  label: string;
  href: string;
};

export const quickLinks: QuickLink[] = [
  { label: "About", href: "https://kprivesalon.com/about-us-2/" },
  { label: "Services", href: "https://kprivesalon.com/services/" },
  { label: "Offers", href: "https://kprivesalon.com/offers/" },
  { label: "Gallery", href: "https://kprivesalon.com/gallery/" },
  { label: "Rate Card", href: "https://kprivesalon.com/rate-card/" },
  { label: "Our Branches", href: "/our-branches" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "https://kprivesalon.com/contact-us/" },
];

export type SocialLink = {
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/kprivesalon/" },
  { label: "Facebook", href: "https://www.facebook.com/kprivesalongamdevi/" },
];
