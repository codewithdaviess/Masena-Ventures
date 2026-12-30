import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RouteHeader from "@/components/layout/RouteHeader";
import { destinations } from "@/data/destinations";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Destinations",
  description:
    "Explore Victoria Falls, Livingstone, Chobe and Hwange through Masena Grand Ventures' experiences and travel offers.",
  path: "/destinations",
  image: "/images/experiences/destinations-hero.webp",
  imageAlt: "Destinations and landscapes across Southern Africa",
});

export default function DestinationsPage() {
  return (
    <>
      <RouteHeader
        title="Destinations"
        backgroundImage="/images/experiences/destinations-hero.webp"
      />
      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="max-w-3xl">
          <h2 className="text-lg font-bold text-foreground sm:text-2xl">
            Explore four destinations across Southern Africa.
          </h2>
          <p className="mt-3 text-sm font-medium text-secondary">
            Discover a little about each destination and the experiences and
            offers available there.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((destination) => (
            <Link
              key={destination.name}
              href={`/destinations/${destination.slug}`}
              className="group overflow-hidden rounded-xs transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={destination.image}
                  alt={destination.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="py-6 px-4">
                <h2 className="text-lg font-bold text-primary">
                  {destination.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {destination.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
