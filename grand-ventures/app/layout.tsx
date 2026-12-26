import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  applicationName: "Masena Grand Ventures",
  title: {
    default: "Masena Grand Ventures",
    template: "%s | Masena Grand Ventures",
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
    siteName: "Masena Grand Ventures",
    url: "/",
    title: "Masena Grand Ventures",
    description:
      "Explore Victoria Falls and the surrounding region with Masena Grand Ventures. Browse cultural experiences, Zambezi activities, safaris and transfer options.",
  },
  twitter: {
    card: "summary",
    title: "Masena Grand Ventures",
    description:
      "Explore Victoria Falls experiences, safaris and transfers with Masena Grand Ventures.",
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
