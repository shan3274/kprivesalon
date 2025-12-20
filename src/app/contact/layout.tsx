import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact K Privé Salon | Reserve a Private Appointment",
  description:
    "Connect with the K Privé Salon concierge team to reserve luxury hair, skincare, nail, and bridal experiences across South Mumbai.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact K Privé Salon | Reserve a Private Appointment",
    description:
      "Speak with the K Privé Salon concierge to arrange bespoke beauty rituals, luxury bridal artistry, and signature treatments across Mumbai.",
    url: "https://kprivesalon.com/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
