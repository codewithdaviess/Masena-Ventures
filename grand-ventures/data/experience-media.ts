import type { ExperienceCategorySlug } from "@/app/experiences/experience-categories";

type ExperienceMedia = {
  images: string[];
  alt: string;
};

function numberedGallery(prefix: string, count: number, alt: string): ExperienceMedia {
  return {
    images: Array.from(
      { length: count },
      (_, index) => `/images/experiences/${prefix}-${index + 1}.webp`,
    ),
    alt,
  };
}

const zambeziBoatGallery = numberedGallery(
  "experience-zambezi-river-boat-cruise",
  7,
  "Guests aboard a Zambezi River cruise boat",
);

export const experienceMediaBySlug: Record<string, ExperienceMedia> = {
  "boma-dinner-drum-show": numberedGallery(
    "experience-boma-dinner-show",
    6,
    "Performers and guests at the Boma Dinner and Drum Show",
  ),
  "zimbabwean-village-life-cultural-tour": numberedGallery(
    "experience-into-zimbabwean-village-life",
    7,
    "Guests taking part in a Zimbabwean village life experience",
  ),
  "zambezi-sunset-dinner-cruise": numberedGallery(
    "experience-sunset-dinner-cruise",
    7,
    "Dinner cruise boat on the Zambezi River at sunset",
  ),
  "zambezi-river-scenic-boat-cruise": zambeziBoatGallery,
  "zambezi-river-lunch-cruise": zambeziBoatGallery,
  "zambezi-river-dinner-cruise": zambeziBoatGallery,
  "devils-pool-livingstone-island-experience": numberedGallery(
    "experience-devils-pool",
    8,
    "Visitors at Devil's Pool beside Victoria Falls",
  ),
  "victoria-falls-flight-of-angels": numberedGallery(
    "experience-victoria-falls-flight-of-the-angels",
    7,
    "Helicopter flight above Victoria Falls and the Zambezi River",
  ),
  "victoria-falls-gorge-helicopter-flight": numberedGallery(
    "experience-victoria-falls-gorge-helicopter-flight",
    7,
    "Helicopter flying above the Victoria Falls gorge",
  ),
  "victoria-falls-wildlife-safari-experience": numberedGallery(
    "experience-safari",
    7,
    "Safari vehicle and wildlife in the African bush",
  ),
  "victoria-falls-big-cat-conservation-experience": numberedGallery(
    "experience-big-cat-conservation",
    7,
    "Visitors observing lions during a big cat conservation experience",
  ),
  "zambezi-national-park-game-drive": numberedGallery(
    "experience-safari",
    7,
    "Safari vehicle and wildlife in the African bush",
  ),
  "victoria-falls-guided-walking-tour": numberedGallery(
    "experience-guided-tour-falls",
    7,
    "Visitors exploring Victoria Falls on a guided walking tour",
  ),
};

export const experienceCategoryImages: Partial<
  Record<ExperienceCategorySlug, string>
> = {
  adrenalin: "/images/experiences/adrenaline.jpg",
  safari: "/images/experiences/safari.jpg",
  air: "/images/experiences/air.jpg",
  river: "/images/experiences/experience-zambezi-river-boat-cruise-6.webp",
  tours: "/images/experiences/tours.jpeg",
  transfers: "/images/experiences/experience-transfers-hero.webp",
  accommodation: "/images/experiences/accomodation.jpg",
};
