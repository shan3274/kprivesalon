import aboutData from "../../data/about.json";

export interface MediaItem {
  type: "image" | "video";
  src: string;
  poster?: string;
}

export interface LeadershipSpotlight {
  name: string;
  role: string;
  description: string;
  media: MediaItem;
}

export interface TimelineItem {
  date: string;
  location: string;
  headline?: string;
  description?: string;
  icon?: string;
}

export interface OpeningHour {
  branch: string;
  hours: string;
}

export interface HeritageStat {
  label: string;
  value: string;
}

export interface AtelierPillar {
  title: string;
  description: string;
}

export interface ContactPhone {
  branch: string;
  number: string;
  tel: string;
}

export interface AboutContent {
  meta: {
    title: string;
    description: string;
  };
  hero?: {
    tagline: string;
    headline: string;
    description: string;
    subDescription: string;
  };
  director: {
    name: string;
    role: string;
    image: string;
    description: string;
  };
  about: {
    title: string;
    description: string;
    location: string;
  };
  heritageStats?: HeritageStat[];
  atelierPillars?: AtelierPillar[];
  leadershipSpotlights?: LeadershipSpotlight[];
  timeline: TimelineItem[];
  openingHours: OpeningHour[];
  contact: {
    email: string;
    phones: ContactPhone[];
    social: {
      instagram: string;
      facebook: string;
    };
  };
  quickLinks: { label: string; href: string }[];
  media?: {
    heroVideo: { src: string; poster: string };
    glowLab: { src: string; alt: string };
    bridalAtelier: { src: string; alt: string };
  };
}

export const aboutContent: AboutContent = aboutData as AboutContent;
