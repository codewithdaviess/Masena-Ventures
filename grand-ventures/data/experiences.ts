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
  const imageAlt = media?.alt ?? "Experience image coming soon";

  return {
    ...item,
    featured: item.featured ?? false,
    galleryImages,
    galleryImageAlts: galleryImages.map(() => imageAlt),
    rating: null,
    reviewCount: 0,
    duration: "To be confirmed",
    minimumPassengers: 1,
    price:
      item.pricing.priceFrom === null
        ? "Contact for pricing"
        : `$${item.pricing.priceFrom}`,
    image: galleryImages[0],
    imageAlt,
    description: item.summary,
    experienceType: "Experience details to be confirmed",
    highlights: [],
    included: [],
    excluded: [],
    itinerary: [],
    requirements: [],
    meetingPoint: "To be confirmed",
    pickup: "To be confirmed",
    faqs: [],
  };
});
