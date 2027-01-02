import type { Experience } from "./experiences";
import { offers, type Offer } from "./offers";

type PackageDetails = Pick<
  Experience,
  | "description"
  | "location"
  | "tags"
  | "highlights"
  | "included"
  | "excluded"
  | "requirements"
  | "itinerary"
  | "minimumPassengers"
  | "meetingPoint"
  | "pickup"
  | "seo"
>;

function createPackage(offer: Offer, details: PackageDetails): Experience {
  return {
    slug: offer.slug,
    title: offer.title,
    rating: null,
    reviewCount: 0,
    duration: offer.duration,
    price: offer.price,
    image: offer.image,
    imageAlt: offer.imageAlt,
    category: "tours",
    featured: true,
    galleryImages: [offer.image],
    galleryImageAlts: [offer.imageAlt],
    experienceType: "Tailor-made travel package",
    faqs: [],
    published: true,
    updatedAt: "2026-12-26",
    ...details,
  };
}

export const packages: Experience[] = [
  createPackage(offers[0], {
    description: "A flexible Victoria Falls escape combining guided sightseeing, river time and adventure activities. Confirm the final activities and travel dates with our team.",
    location: "Victoria Falls",
    tags: ["Victoria Falls", "Adventure", "Tailor-made package"],
    highlights: ["Victoria Falls sightseeing", "Adventure activity planning", "Private travel support"],
    included: ["Accommodation planning", "Airport transfer coordination", "Daily itinerary support"],
    excluded: ["International flights", "Travel insurance", "Activities not confirmed in your final quote"],
    requirements: ["Passport valid for travel", "Travel insurance recommended", "Confirm activity availability before booking"],
    itinerary: [
      { title: "Day 1", description: "Arrive in Victoria Falls, transfer to your accommodation and settle in." },
      { title: "Day 2", description: "Explore Victoria Falls with time for a guided rainforest visit and optional adventure activity." },
      { title: "Day 3", description: "Enjoy a Zambezi experience or another selected activity from your tailored plan." },
      { title: "Day 4", description: "Final morning at leisure and transfer to the airport." },
    ],
    minimumPassengers: 1,
    meetingPoint: "Victoria Falls accommodation or airport",
    pickup: "Airport and accommodation transfers can be arranged",
    seo: { metaTitle: "Victoria Falls Adventure Escape | Masena Grand Ventures", metaDescription: "Plan a flexible Victoria Falls adventure escape with Masena Grand Ventures.", keywords: ["Victoria Falls package", "Zimbabwe adventure escape"] },
  }),
  createPackage(offers[1], {
    description: "Combine the wonder of Victoria Falls with a Chobe wildlife day trip in a carefully paced Southern African escape.",
    location: "Victoria Falls and Chobe",
    tags: ["Victoria Falls", "Chobe", "Safari package"],
    highlights: ["Victoria Falls rainforest", "Chobe wildlife viewing", "Cross-border planning"],
    included: ["Accommodation planning", "Chobe excursion coordination", "Transport planning between activities"],
    excluded: ["Visas and border fees", "International flights", "Personal expenses"],
    requirements: ["Passport and appropriate visas", "Travel insurance recommended", "Border requirements must be confirmed"],
    itinerary: [
      { title: "Day 1", description: "Arrive in Victoria Falls and transfer to your accommodation." },
      { title: "Day 2", description: "Discover Victoria Falls and enjoy an optional sunset experience." },
      { title: "Day 3", description: "Travel to Chobe for a full-day wildlife and river safari before returning to Victoria Falls." },
      { title: "Day 4", description: "Depart after breakfast or continue with an optional extension." },
    ],
    minimumPassengers: 1,
    meetingPoint: "Victoria Falls accommodation or airport",
    pickup: "Pickup points are confirmed with your itinerary",
    seo: { metaTitle: "Victoria Falls and Chobe Package | Masena Grand Ventures", metaDescription: "Experience Victoria Falls and Chobe National Park in one coordinated travel package.", keywords: ["Victoria Falls Chobe package", "Chobe safari package"] },
  }),
  createPackage(offers[2], {
    description: "A wildlife-focused journey pairing Victoria Falls with a Hwange safari experience and time to explore Zimbabwe at a relaxed pace.",
    location: "Hwange and Victoria Falls",
    tags: ["Hwange", "Wildlife", "Safari package"],
    highlights: ["Hwange wildlife viewing", "Victoria Falls extension", "Private itinerary planning"],
    included: ["Safari planning", "Accommodation coordination", "Ground transfer planning"],
    excluded: ["Park fees not included in the final quote", "Flights", "Personal expenses"],
    requirements: ["Travel insurance recommended", "Early booking for safari availability", "Confirm park access requirements"],
    itinerary: [
      { title: "Day 1", description: "Arrive and transfer towards Hwange for your safari stay." },
      { title: "Day 2", description: "Enjoy a guided wildlife experience in the Hwange region." },
      { title: "Day 3", description: "Travel onward to Victoria Falls and explore the surrounding area." },
      { title: "Day 4", description: "Depart or extend your stay with another selected experience." },
    ],
    minimumPassengers: 1,
    meetingPoint: "Confirmed accommodation or airport pickup point",
    pickup: "Transfers are arranged around the confirmed safari itinerary",
    seo: { metaTitle: "Hwange Wildlife Journey | Masena Grand Ventures", metaDescription: "Plan a Hwange wildlife journey with a Victoria Falls extension through Masena Grand Ventures.", keywords: ["Hwange safari package", "Zimbabwe wildlife journey"] },
  }),
  createPackage(offers[3], {
    description: "A relaxed Zambezi-focused package with river time, a sunset cruise and space to add the Victoria Falls experiences that suit your trip.",
    location: "Victoria Falls and the Zambezi River",
    tags: ["Zambezi River", "Sunset cruise", "Tailor-made package"],
    highlights: ["Zambezi sunset cruise", "Victoria Falls time", "Flexible activity choices"],
    included: ["Cruise coordination", "Accommodation planning", "Personalised activity recommendations"],
    excluded: ["Flights", "Travel insurance", "Optional activities not included in the confirmed quote"],
    requirements: ["Cruise availability is seasonal", "Weather may affect river activities", "Travel insurance recommended"],
    itinerary: [
      { title: "Day 1", description: "Arrive in Victoria Falls and settle into your accommodation." },
      { title: "Day 2", description: "Visit Victoria Falls and choose an afternoon activity." },
      { title: "Day 3", description: "Enjoy a relaxed day with a Zambezi sunset cruise." },
      { title: "Day 4", description: "Depart after breakfast or add an optional extension." },
    ],
    minimumPassengers: 1,
    meetingPoint: "Victoria Falls accommodation or airport",
    pickup: "Pickup and return details are confirmed before travel",
    seo: { metaTitle: "Zambezi River Moments | Masena Grand Ventures", metaDescription: "Enjoy a relaxed Zambezi River package with sunset cruising and Victoria Falls experiences.", keywords: ["Zambezi River package", "Victoria Falls sunset cruise"] },
  }),
];

export const publishedPackages = packages.filter((travelPackage) => travelPackage.published);
