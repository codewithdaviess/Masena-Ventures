import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import JsonLd from "@/components/seo/JsonLd";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_NAME,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  applicationName: SITE_NAME,
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Explore Victoria Falls and the surrounding region with Masena Grand Ventures. Browse cultural experiences, Zambezi activities, safaris and transfer options.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: "Masena Grand Ventures",
    description:
      "Explore Victoria Falls and the surrounding region with Masena Grand Ventures. Browse cultural experiences, Zambezi activities, safaris and transfer options.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_IMAGE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masena Grand Ventures",
    description:
      "Explore Victoria Falls experiences, safaris and transfers with Masena Grand Ventures.",
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_IMAGE_ALT }],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Masena Grand Ventures",
  url: SITE_URL.toString(),
  description:
    "Victoria Falls travel experiences, safaris, Zambezi activities and transfers.",
  telephone: "+263779855169",
  email: "muleyapanel@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4899 Chinotimba (Chinotimba Township)",
    addressLocality: "Victoria Falls",
    addressRegion: "Matabeleland North Province",
    addressCountry: "ZW",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL.toString(),
  publisher: {
    "@type": "TravelAgency",
    name: SITE_NAME,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
