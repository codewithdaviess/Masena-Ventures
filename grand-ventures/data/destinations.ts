export type DestinationSlug =
  | "victoria-falls"
  | "livingstone"
  | "chobe"
  | "hwange";

export type Destination = {
  slug: DestinationSlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  experienceLocations: string[];
};

export const destinations: Destination[] = [
  {
    slug: "victoria-falls",
    name: "Victoria Falls",
    subtitle: "Waterfalls, cruises and adventure",
    description:
      "Explore Zimbabwe's iconic waterfall and the adventures around it.",
    image: "/images/experiences/victoria-falls-adventure-escape.webp",
    imageAlt: "Adventure experiences around Victoria Falls",
    experienceLocations: [
      "Victoria Falls",
      "Victoria Falls Bridge",
      "Victoria Falls Region",
      "Victoria Falls Rainforest",
      "Zambezi National Park",
    ],
  },
  {
    slug: "livingstone",
    name: "Livingstone",
    subtitle: "Zambia's gateway to the Falls",
    description:
      "Discover Livingstone and nearby island experiences on the Zambian side of Victoria Falls.",
    image: "/images/experiences/experience-livingstone-zambia-falls-day-1.webp",
    imageAlt: "Victoria Falls and the surrounding landscape near Livingstone",
    experienceLocations: [
      "Livingstone",
      "Livingstone Island",
      "Mosi-oa-Tunya National Park",
    ],
  },
  {
    slug: "chobe",
    name: "Chobe",
    subtitle: "Botswana wildlife safaris",
    description:
      "Visit Botswana's Chobe region as part of a multi-day Victoria Falls getaway.",
    image: "/images/experiences/experience-chobe-national-park-day-safari-1.webp",
    imageAlt: "Wildlife in Chobe National Park",
    experienceLocations: ["Chobe"],
  },
  {
    slug: "hwange",
    name: "Hwange",
    subtitle: "Zimbabwe wildlife country",
    description:
      "Discover Zimbabwe's wildlife on a journey through the Hwange region.",
    image: "/images/experiences/experience-hwange-national-park-day-safari-1.webp",
    imageAlt: "Wildlife in Hwange National Park",
    experienceLocations: ["Hwange", "Hwange National Park"],
  },
];
