import type { Metadata } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ClientLayout } from "@/components/ClientLayout";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kprivesalon.com"),
  title: "K Privé Salon | Luxury Hair, Beauty & Bridal Studio in Mumbai",
  description:
    "K Privé Salon is South Mumbai's destination for couture hair, advanced skincare, nail artistry, and bespoke bridal looks across six luxury addresses.",
  keywords: [
    "K Prive Salon",
    "Luxury Salon Mumbai",
    "Bridal Makeup Mumbai",
    "Keratin Treatment Mumbai",
    "Nail Art South Bombay",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    type: "website",
    url: "https://kprivesalon.com",
    title: "K Privé Salon | Luxury Hair, Beauty & Bridal Studio in Mumbai",
    description:
      "Discover signature hair couture, skincare rituals, nail artistry, and bridal transformations crafted by K Privé Salon's global team of experts.",
    siteName: "K Privé Salon",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "K Privé Salon | Luxury Hair, Beauty & Bridal Studio in Mumbai",
    description:
      "Experience red carpet–ready beauty with couture hair, skincare, and bridal artistry at K Privé Salon's signature Mumbai destinations.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${playfair.variable} bg-transparent text-[var(--ink)] antialiased`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
