import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ExperienceCard from "@/components/experiences/ExperienceCard";
import RouteHeader from "@/components/layout/RouteHeader";
import JsonLd from "@/components/seo/JsonLd";
import { destinations } from "@/data/destinations";
import { publishedExperiences } from "@/data/experiences";
import { offers } from "@/data/offers";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

type DestinationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    return { title: "Destination" };
  }

  return createPageMetadata({
    title: `${destination.name} Travel Experiences`,
    description: destination.description,
    path: `/destinations/${destination.slug}`,
    image: destination.image,
    imageAlt: destination.imageAlt,
  });
}

export default async function DestinationPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;
  const destination = destinations.find((item) => item.slug === slug);

  if (!destination) {
    notFound();
  }

  const path = `/destinations/${destination.slug}`;
  const destinationJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${destination.name} Travel Experiences`,
    description: destination.description,
    url: absoluteUrl(path),
    primaryImageOfPage: absoluteUrl(destination.image),
  };

  const locationSet = new Set(destination.experienceLocations);
  const destinationExperiences = publishedExperiences.filter((experience) =>
    locationSet.has(experience.location),
  );
  const destinationOffers = offers.filter((offer) =>
    offer.destinationSlugs.includes(destination.slug),
  );

  return (
    <>
      <JsonLd data={destinationJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Destinations", path: "/destinations" },
          { name: destination.name },
        ])}
      />
      <RouteHeader
        title={destination.name}
        description={destination.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      />
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:px-12">
        <div className="relative mt-6 aspect-[16/7] overflow-hidden rounded-xs">
          <Image
            src={destination.image}
            alt={destination.imageAlt}
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
        </div>

        <section className="mt-12" aria-labelledby="destination-experiences">
          <h2
            id="destination-experiences"
            className="text-2xl font-semibold text-foreground"
          >
            Experiences
          </h2>
          {destinationExperiences.length > 0 ? (
            <div className="mt-6 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinationExperiences.map((experience) => (
                <ExperienceCard
                  key={experience.slug}
                  experience={experience}
                  showReviewSummary={false}
                />
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Individual experiences for this destination are not currently
              listed.
            </p>
          )}
        </section>

        <section className="mt-12" aria-labelledby="destination-offers">
          <h2
            id="destination-offers"
            className="text-2xl font-semibold text-foreground"
          >
            Offers
          </h2>
          {destinationOffers.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinationOffers.map((offer) => (
                <article
                  key={offer.title}
                  className="overflow-hidden rounded-xs border border-border bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={offer.image}
                      alt={offer.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute left-4 top-4 rounded-sm bg-brand-blue px-3 py-2 text-xs font-bold uppercase tracking-wide text-white">
                      {offer.badge}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-primary">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {offer.duration}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {offer.price}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              There are no current offers listed for this destination.
            </p>
          )}
        </section>
      </div>
    </>
  );
}
