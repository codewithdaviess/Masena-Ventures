import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ExperienceBooking from "@/components/experiences/ExperienceBooking";
import ExperienceEnquiry from "@/components/experiences/ExperienceEnquiry";
import ExperienceGallery from "@/components/experiences/ExperienceGallery";
import ExperienceItinerary from "@/components/experiences/ExperienceItinerary";
import ExperienceSections from "@/components/experiences/ExperienceSections";
import JsonLd from "@/components/seo/JsonLd";
import { publishedPackages } from "@/data/packages";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

type PackagePageProps = { params: Promise<{ slug: string }> };

export const instant = false;

export function generateStaticParams() {
  return publishedPackages.map((travelPackage) => ({ slug: travelPackage.slug }));
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const travelPackage = publishedPackages.find((item) => item.slug === slug);
  return travelPackage
    ? createPageMetadata({ title: travelPackage.seo.metaTitle, description: travelPackage.seo.metaDescription, path: `/offers/${travelPackage.slug}`, image: travelPackage.image, imageAlt: travelPackage.imageAlt })
    : { title: "Travel package" };
}

export default async function PackagePage({ params }: PackagePageProps) {
  const { slug } = await params;
  const travelPackage = publishedPackages.find((item) => item.slug === slug);
  if (!travelPackage) notFound();

  const path = `/offers/${travelPackage.slug}`;
  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "TouristTrip", name: travelPackage.title, description: travelPackage.description, url: absoluteUrl(path), image: absoluteUrl(travelPackage.image), provider: { "@type": "TravelAgency", name: "Masena Grand Ventures", url: absoluteUrl("/") } }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Offers & Packages", path: "/offers" }, { name: travelPackage.title }])} />
      <div className="mb-10 hidden sm:block">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Offers & Packages", href: "/offers" }, { label: travelPackage.title }]} />
      </div>
      <ExperienceGallery title={travelPackage.title} images={travelPackage.galleryImages} imageAlts={travelPackage.galleryImageAlts} />
      <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-8">
        <div className="space-y-10 lg:col-span-2">
          <ExperienceBooking title={travelPackage.title} price={travelPackage.price} description={travelPackage.description} />
          <ExperienceSections experience={travelPackage} />
          {travelPackage.itinerary.length > 0 && <ExperienceItinerary items={travelPackage.itinerary} />}
        </div>
        <aside className="lg:col-span-1"><div className="self-start lg:sticky lg:top-24"><ExperienceEnquiry title={travelPackage.title} duration={travelPackage.duration} minimumPassengers={travelPackage.minimumPassengers} /></div></aside>
      </div>
    </div>
  );
}
