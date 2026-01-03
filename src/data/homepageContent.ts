import homepageJson from "../../data/homepage.json";

export type HomepageJson = typeof homepageJson;

const branchPhoneLabelOverrides: Record<string, string> = {
  Gamdevi: "Gamdevi Shop",
  "Peddar Road": "Pedder Road",
  "PDP Garden": "Nepeansea Road (PDP)",
  "Petit Hall": "Nepeansea Road (Petit Hall)",
  Agripada: "Agripada",
};

const footer = homepageJson.footer;
const phoneLookup = Object.fromEntries(footer.phoneNumbers.map((entry) => [entry.label, entry]));

export type HomepageBranch = {
  name: string;
  detailPage: string;
  address: string;
  reviewUrl: string;
  visitUrl: string;
  phone?: {
    label: string;
    display: string;
    tel: string;
  };
};

const branches: HomepageBranch[] = homepageJson.branches.map((branch) => {
  const overrideLabel = branchPhoneLabelOverrides[branch.name] ?? branch.name;
  const phone = phoneLookup[overrideLabel];

  return {
    ...branch,
    phone,
  };
});

export type ContactCard = {
  label: string;
  value: string;
  href: string;
  rawTel?: string;
};

const contactCards: ContactCard[] = [
  { label: "Kprive Mumbai", value: "91361 26644", href: "tel:+919136126644", rawTel: "+919136126644" },
  ...footer.phoneNumbers.map((entry) => ({
    label: entry.label,
    value: entry.display,
    href: `tel:${entry.tel}`,
    rawTel: entry.tel,
  })),
  { label: "Email", value: footer.contactEmail, href: `mailto:${footer.contactEmail}` },
];

export const homepageContent = {
  about: homepageJson.about,
  servicesCarousel: homepageJson.servicesCarousel,
  newServices: homepageJson.newServices,
  instagramFeed: homepageJson.instagramFeed,
  ctas: homepageJson.ctas,
  offers: homepageJson.offers,
  bookingForm: homepageJson.bookingForm,
  map: homepageJson.map,
  branches,
  contactCards,
  quickLinks: footer.quickLinks,
  openingHours: footer.openingHours,
  socialLinks: footer.social,
  phoneNumbers: footer.phoneNumbers,
};

export type HomepageAbout = typeof homepageJson.about;
export type HomepageServiceItem = (typeof homepageJson.servicesCarousel)[number];
export type HomepageNewServices = typeof homepageJson.newServices;
export type HomepageOffer = typeof homepageJson.offers;
export type HomepageCta = (typeof homepageJson.ctas)[number];
export type HomepageQuickLink = (typeof homepageJson.footer.quickLinks)[number];
export type HomepageSocialLink = (typeof homepageJson.footer.social)[number];
export type HomepageOpeningHour = (typeof homepageJson.footer.openingHours)[number];
export type HomepageContactCard = ContactCard;
export type { Product as HomepageProduct } from "./productsContent";
