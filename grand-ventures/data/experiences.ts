import type { ExperienceCardData } from "@/components/experiences/ExperienceCard";
import type { ExperienceFAQ } from "@/components/experiences/ExperienceFAQs";
import type { ItineraryItem } from "@/components/experiences/ExperienceItinerary";
import type { ExperienceCategorySlug } from "@/app/experiences/experience-categories";
import { experienceMediaBySlug } from "./experience-media";
import { experienceCatalog } from "./experience-catalog";

const placeholderImage = "/images/placeholders/experience-placeholder.svg";

export type Experience = ExperienceCardData & {
  category: ExperienceCategorySlug;
  featured: boolean;
  galleryImages: string[];
  galleryImageAlts: string[];
  experienceType: string;
  minimumPassengers: number;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryItem[];
  requirements: string[];
  meetingPoint: string;
  pickup: string;
  faqs: ExperienceFAQ[];
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
  published: boolean;
  updatedAt?: string;
};

export function experienceTagSlug(tag: string) {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const experiences: Experience[] = experienceCatalog.map((item) => {
  const media = experienceMediaBySlug[item.slug];
  const galleryImages = media?.images ?? [placeholderImage];
  const imageAlt = media?.alt ?? `${item.title} image coming soon`;

  return {
    ...item,
    published: item.published ?? true,
    featured: item.featured ?? false,
    galleryImages,
    galleryImageAlts: galleryImages.map(() => imageAlt),
    rating: null,
    reviewCount: 0,
    minimumPassengers: 1,
    price:
      item.pricing.priceFrom === null
        ? "Contact for pricing"
        : `$${item.pricing.priceFrom}`,
    image: galleryImages[0],
    imageAlt,
    description: item.summary,
    experienceType: item.category,
    itinerary: [],
    meetingPoint: "To be confirmed",
    pickup: "To be confirmed",
    faqs: [],
  };
});

export const publishedExperiences = experiences.filter(
  (experience) => experience.published,
);
