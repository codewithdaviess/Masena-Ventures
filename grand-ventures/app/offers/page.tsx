import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RouteHeader from "@/components/layout/RouteHeader";
import { publishedPackages } from "@/data/packages";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Offers & Packages",
  description: "Explore curated Victoria Falls, Chobe, Hwange and Zambezi travel packages from Masena Grand Ventures.",
  path: "/offers",
});

export default function OffersPage() {
  return (
    <>
      <RouteHeader title="Offers & Packages" description="Curated journeys with room to tailor the pace, activities and travel details to your plans." />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
        {publishedPackages.map((travelPackage) => (
          <article key={travelPackage.slug} className="overflow-hidden rounded-xs border border-border bg-white shadow-sm">
            <div className="relative aspect-[4/3]">
              <Image src={travelPackage.image} alt={travelPackage.imageAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{travelPackage.duration}</p>
              <h2 className="mt-2 text-xl font-bold text-primary">{travelPackage.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{travelPackage.description}</p>
              <p className="mt-4 font-semibold text-foreground">From {travelPackage.price}</p>
              <Link href={`/offers/${travelPackage.slug}`} className="mt-5 inline-flex rounded-xs bg-brand-blue px-4 py-3 text-sm font-semibold text-white hover:bg-brand-blue/80">View package</Link>
            </div>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-4xl px-5 pb-16 text-center sm:px-8">
        <h2 className="text-2xl font-semibold text-foreground">Need something different?</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">Build a tailor-made itinerary around your dates, interests and budget.</p>
        <Link href="/tailor-made-packages" className="mt-6 inline-flex rounded-xs border border-brand-blue px-5 py-3 text-sm font-semibold text-brand-blue hover:bg-brand-blue hover:text-white">Plan a tailor-made package</Link>
      </section>
    </>
  );
}
