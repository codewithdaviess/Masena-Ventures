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
  "victoria-falls-white-water-rafting": {
    images: [
      "/images/experiences/zambezi-white-water-rafting.webp",
    ],
    alt: "Visitors rafting through white water on the Zambezi River",
  },
  "victoria-falls-gorge-swing": {
    images: ["/images/experiences/gorge-swing-01.webp"],
    alt: "Adventurers on a gorge swing above the Batoka Gorge",
  },
  "tandem-gorge-swing-experience": {
    images: ["/images/experiences/tandem-swing-01.jpg"],
    alt: "Visitors taking part in a tandem gorge swing above the Batoka Gorge",
  },
  "victoria-falls-tandem-zipline": {
    images: ["/images/experiences/tandem-zipline-01.jpg"],
    alt: "Visitors riding a tandem zipline over the Batoka Gorge",
  },
  "victoria-falls-flying-fox-experience": {
    images: [
      "/images/experiences/flying-fox-01.jpg",
      "/images/experiences/flying-fox-02.jpg",
      "/images/experiences/flying-fox-03.jpg",
      "/images/experiences/flying-fox-04.jpg",
    ],
    alt: "Visitors flying across the Batoka Gorge on a Flying Fox",
  },
  "victoria-falls-canopy-tour": {
    images: [
      "/images/experiences/canopy-01.jpg",
      "/images/experiences/canopy-02.jpg",
    ],
    alt: "Visitors exploring the Victoria Falls canopy tour",
  },
  "victoria-falls-zipline-experience": {
    images: [
      "/images/experiences/zip-line-01.jpg",
      "/images/experiences/zip-line-02.jpg",
    ],
    alt: "A visitor riding a zipline across the Batoka Gorge",
  },
  "victoria-falls-bungee-jump": {
    images: [
      "/images/experiences/victoria-falls-bunjee-jumping.webp",
    ],
    alt: "A bungee jump at Victoria Falls Bridge",
  },
  "victoria-falls-quad-bike-adventure": {
    images: ["/images/experiences/quad-biking-01.jpg"],
    alt: "A quad bike adventure near Victoria Falls",
  },
  "zambezi-sunset-dinner-cruise": numberedGallery(
    "experience-sunset-dinner-cruise",
    7,
    "Dinner cruise boat on the Zambezi River at sunset",
  ),
  "livingstone-island-breakfast-experience": {
    images: ["/images/experiences/livingstone-break-01.jpg"],
    alt: "Breakfast buffet for a Livingstone Island experience",
  },
  "livingstone-island-lunch-experience": {
    images: ["/images/experiences/livingstone-lunch-01.jpg"],
    alt: "Outdoor lunch setting on Livingstone Island",
  },
  "livingstone-island-high-tea-experience": {
    images: ["/images/experiences/livingstone-high-tea.jpg"],
    alt: "Tea and pastries served for Livingstone Island high tea",
  },
  "zambezi-river-jet-boat-experience": {
    images: ["/images/experiences/zambezi-jetboat-01.jpg"],
    alt: "Jet boat speeding along the Zambezi River",
  },
  "zambezi-river-scenic-boat-cruise": {
    images: ["/images/experiences/scenic-boat-cruise-01.jpg"],
    alt: "Scenic boat cruise on the Zambezi River",
  },
  "zambezi-river-lunch-cruise": {
    images: ["/images/experiences/boat-cruise-lunch.jpg"],
    alt: "Boat serving lunch on the Zambezi River",
  },
  "zambezi-river-dinner-cruise": {
    images: ["/images/experiences/dinner-boat-cruise-01.jpg"],
    alt: "Dinner cruise boat on the Zambezi River at sunset",
  },
  "devils-pool-livingstone-island-experience": {
    images: [
      "/images/experiences/devils-pool-01.webp",
      "/images/experiences/devils-pool-02.webp",
      "/images/experiences/devils-pool-03.webp",
      "/images/experiences/devils-pool-04.webp",
      "/images/experiences/devils-pool-05.webp",
      "/images/experiences/devils-pool-06.webp",
      "/images/experiences/experience-devils-pool-7.webp",
      "/images/experiences/experience-devils-pool-8.webp",
    ],
    alt: "Visitors at Devil's Pool beside Victoria Falls",
  },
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
  "victoria-falls-13-minute-helicopter-flight": {
    images: [
      "/images/experiences/victoria-falls-scenic-helicopter-flight.webp",
    ],
    alt: "Scenic helicopter flying above Victoria Falls",
  },
  "victoria-falls-25-minute-helicopter-flight": {
    images: ["/images/experiences/experience-victoria-falls-flight-of-the-angels-4.webp"],
    alt: "Extended helicopter flight over Victoria Falls and the Zambezi gorge",
  },
  "zambia-15-minute-microlight-flight": {
    images: ["/images/experiences/microlight-01.jpg"],
    alt: "Scenic flight over Victoria Falls and the Zambezi landscape",
  },
  "zambia-25-minute-microlight-flight": {
    images: ["/images/experiences/microlight-01.jpg"],
    alt: "Scenic microlight flight over Victoria Falls and the Zambezi landscape",
  },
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
  "victoria-falls-elephant-interaction-experience": {
    images: ["/images/experiences/elephant-interaction-01.jpg"],
    alt: "Elephants in a wildlife experience near Victoria Falls",
  },
  "victoria-falls-elephant-riding-experience": {
    images: ["/images/experiences/elephant-ring-01.jpg"],
    alt: "Visitors riding elephants during an elephant safari",
  },
  "full-day-chobe-safari": {
    images: ["/images/experiences/full-day-chobe.jpg"],
    alt: "Wildlife and safari guests in Chobe National Park",
  },
  "full-day-hwange-safari": {
    images: ["/images/experiences/full-day-hwange.jpg"],
    alt: "Safari vehicle and lions in Hwange National Park",
  },
  "victoria-falls-lion-walking-experience": {
    images: ["/images/experiences/lion-walking-safari-01.jpg"],
    alt: "Visitors walking alongside lions during a guided safari",
  },
  "victoria-falls-cheetah-walking-experience": {
    images: ["/images/experiences/cheetah walking-01.jpg"],
    alt: "Visitor enjoying a guided cheetah experience",
  },
  "zambezi-national-park-game-drive": numberedGallery(
    "experience-safari",
    7,
    "Safari vehicle and wildlife in the African bush",
  ),
  "private-game-reserve-safari-experience": {
    images: ["/images/experiences/private-game-reserve-01.jpg"],
    alt: "Zebras and a safari vehicle in a private game reserve",
  },
  "zambezi-night-drive-bush-dinner": {
    images: ["/images/experiences/zambezi-night-game-drive-and-bush-dinner-01.jpg"],
    alt: "Safari vehicle on an evening night drive in the bush",
  },
  "zambia-rhino-safari-experience": {
    images: ["/images/experiences/rhino-01.jpg"],
    alt: "White rhino during a guided safari near Livingstone",
  },
  "victoria-falls-guided-walking-tour": {
    images: ["/images/experiences/guided-tour-01.jpeg"],
    alt: "Visitors exploring Victoria Falls on a guided walking tour",
  },
  "simunye-theatre-experience": {
    images: ["/images/experiences/simunye-01.jpg"],
    alt: "Cultural theatre and entertainment experience in Victoria Falls",
  },
  "bamba-tram-sunrise-run": {
    images: [
      "/images/experiences/bamba-tram-01.jpg",
      "/images/experiences/bamba-tram-02.jpg",
    ],
    alt: "Scenic sunrise tram experience around Victoria Falls",
  },
};

export const experienceCategoryImages: Partial<
  Record<ExperienceCategorySlug, string>
> = {
  adrenalin: "/images/experiences/adrenaline.JPG",
  safari: "/images/experiences/categories-safari.webp",
  air: "/images/experiences/air.jpg",
  river: "/images/experiences/experience-zambezi-river-boat-cruise-6.webp",
  tours: "/images/experiences/tours.jpeg",
  transfers: "/images/experiences/experience-transfers-hero.webp",
  accommodation: "/images/experiences/accomodation.jpg",
};
