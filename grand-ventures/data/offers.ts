import type { DestinationSlug } from "./destinations";

export type PromotionalBadge =
  | "Bestseller"
  | "Most Popular"
  | "Trending"
  | "Special Offer"
  | "Limited Availability"
  | "Best Value"
  | "New Experience"
  | "Editor's Pick"
  | "Guest Favourite"
  | "Flash Sale"
  | "Early Bird Deal"
  | "Must-Do Experience";

export type BadgeTone = "green" | "gold" | "blue" | "orange";

export type Offer = {
  slug: string;
  title: string;
  duration: string;
  price: string;
  badge: PromotionalBadge;
  badgeTone: BadgeTone;
  image: string;
  imageAlt: string;
  destinationSlugs: DestinationSlug[];
};

export const offers: Offer[] = [
  {
    slug: "victoria-falls-adventure-escape",
    title: "Victoria Falls Adventure Escape",
    duration: "4 days / 3 nights",
    price: "$499 per person",
    badge: "Must-Do Experience",
    badgeTone: "green",
    image: "/images/experiences/victoria-falls-adventure-escape.webp",
    imageAlt: "Adventure experiences around Victoria Falls",
    destinationSlugs: ["victoria-falls"],
  },
  {
    slug: "victoria-falls-chobe",
    title: "Victoria Falls & Chobe",
    duration: "4 days / 3 nights",
    price: "$699 per person",
    badge: "Bestseller",
    badgeTone: "gold",
    image: "/images/experiences/victoria-falls-chobe-escape.webp",
    imageAlt: "Victoria Falls and Chobe safari scenery",
    destinationSlugs: ["victoria-falls", "chobe"],
  },
  {
    slug: "hwange-wildlife-journey",
    title: "Hwange Wildlife Journey",
    duration: "4 days / 3 nights",
    price: "$549 per person",
    badge: "Trending",
    badgeTone: "blue",
    image: "/images/experiences/victoria-falls-hwange.webp",
    imageAlt: "Wildlife safari in the Hwange region",
    destinationSlugs: ["hwange"],
  },
  {
    slug: "zambezi-river-moments",
    title: "Zambezi River Moments",
    duration: "4 days / 3 nights",
    price: "$299 per person",
    badge: "Special Offer",
    badgeTone: "orange",
    image: "/images/experiences/experience-sunset-dinner-cruise-1.webp",
    imageAlt: "Dinner cruise on the Zambezi River at sunset",
    destinationSlugs: ["victoria-falls"],
  },
];
