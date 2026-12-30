import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ExperienceBooking from "@/components/experiences/ExperienceBooking";
import ExperienceBreadcrumbs from "@/components/experiences/ExperienceBreadcrumbs";
import ExperienceEnquiry from "@/components/experiences/ExperienceEnquiry";
import ExperienceGallery from "@/components/experiences/ExperienceGallery";
import ExperienceReviews from "@/components/experiences/ExperienceReviews";
import ExperienceSections from "@/components/experiences/ExperienceSections";
import JsonLd from "@/components/seo/JsonLd";
import { publishedExperiences } from "@/data/experiences";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

// This route reads the URL to select its experience. Render it as a blocking
// route instead of requiring the param read to be streamed through Suspense.
export const instant = false;

type ExperiencePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedExperiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;
  const experience = publishedExperiences.find((item) => item.slug === slug);

  if (!experience) {
    return { title: "Experience" };
  }

  return createPageMetadata({
    title: experience.seo.metaTitle,
    description: experience.seo.metaDescription,
    path: `/experiences/${experience.slug}`,
    image: experience.image,
    imageAlt: experience.imageAlt,
  });
}

export default async function ExperiencePage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;
  const experience = publishedExperiences.find((item) => item.slug === slug);

  if (!experience) {
    notFound();
  }

  const path = `/experiences/${experience.slug}`;
  const experienceJsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: experience.title,
    description: experience.description,
    url: absoluteUrl(path),
    image: absoluteUrl(experience.image),
    touristType: experience.tags,
    provider: {
      "@type": "TravelAgency",
      name: "Masena Grand Ventures",
      url: absoluteUrl("/"),
    },
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <JsonLd data={experienceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Experiences", path: "/experiences" },
          { name: experience.title },
        ])}
      />
      <div className="mb-10 hidden sm:block">
        <Suspense
          fallback={
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Experiences", href: "/experiences" },
                { label: experience.title },
              ]}
            />
          }
        >
          <ExperienceBreadcrumbs
            title={experience.title}
            categorySlug={experience.category}
          />
        </Suspense>
      </div>
      <ExperienceGallery
        title={experience.title}
        images={experience.galleryImages}
        imageAlts={experience.galleryImageAlts}
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-3 lg:gap-8">
        <div className="space-y-10 lg:col-span-2">
          <ExperienceBooking
            title={experience.title}
            price={experience.price}
            description={experience.description}
          />
          <ExperienceSections experience={experience} />
        </div>
        <aside className="lg:col-span-1">
          <div className="self-start lg:sticky lg:top-24">
            <ExperienceEnquiry
              minimumPassengers={experience.minimumPassengers}
            />
          </div>
          <div className="mt-8">
            <ExperienceReviews
              experienceSlug={experience.slug}
              fallbackRating={experience.rating}
              fallbackReviewCount={experience.reviewCount}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
