import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: "Masena Grand Ventures",
    template: "%s | Masena Grand Ventures",
  },
  description:
    "Explore Victoria Falls and the surrounding region with Masena Grand Ventures. Browse cultural experiences, Zambezi activities, safaris and transfer options.",
  openGraph: {
    type: "website",
    siteName: "Masena Grand Ventures",
    title: "Masena Grand Ventures",
    description:
      "Explore Victoria Falls and the surrounding region with Masena Grand Ventures. Browse cultural experiences, Zambezi activities, safaris and transfer options.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
