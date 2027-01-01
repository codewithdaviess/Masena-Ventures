export type TransferCategory =
  | "Airport transfers"
  | "Private and cross-border transfers"
  | "Tours and transfers";

export type Transfer = {
  slug: string;
  name: string;
  category: TransferCategory;
  location: string;
  tags: string[];
  price: string;
  priceUnit: "vehicle" | "person";
};

export const transfers: Transfer[] = [
  {
    slug: "victoria-falls-airport-private-transfer",
    name: "Victoria Falls Airport Private Transfer",
    category: "Airport transfers",
    location: "Victoria Falls",
    tags: ["Airport transfer", "Private"],
    price: "$40 (1–4 passengers) · $15 per passenger (5+ passengers)",
    priceUnit: "vehicle",
  },
  {
    slug: "victoria-falls-to-livingstone-private-transfer",
    name: "Victoria Falls to Livingstone Private Transfer",
    category: "Private and cross-border transfers",
    location: "Victoria Falls to Livingstone",
    tags: ["Private", "Cross-border"],
    price: "Contact us for current pricing",
    priceUnit: "vehicle",
  },
  {
    slug: "victoria-falls-to-kazungula-border-private-transfer",
    name: "Victoria Falls to Kazungula Border Private Transfer",
    category: "Private and cross-border transfers",
    location: "Victoria Falls to Kazungula Border",
    tags: ["Private", "Cross-border"],
    price: "$160 (1–4 passengers) · $40 per passenger (5+ passengers)",
    priceUnit: "vehicle",
  },
  {
    slug: "victoria-falls-to-livingstone-airport-transfer",
    name: "Victoria Falls Town to Livingstone Airport Transfer",
    category: "Airport transfers",
    location: "Victoria Falls to Livingstone Airport, Zambia",
    tags: ["Airport transfer", "Private", "Cross-border"],
    price: "$70 (1-4 passengers) · $20 per passenger (5+ passengers)",
    priceUnit: "vehicle",
  },
  {
    slug: "victoria-falls-to-avani-zambia-transfer",
    name: "Victoria Falls to Avani Resort Transfer",
    category: "Private and cross-border transfers",
    location: "Victoria Falls to Avani, Zambia",
    tags: ["Private", "Cross-border", "Hotel transfer"],
    price: "$45 (1-4 passengers) · $10 per passenger (5+ passengers)",
    priceUnit: "vehicle",
  },
  {
    slug: "victoria-falls-to-livingstone-hotels-transfer",
    name: "Victoria Falls to Livingstone Hotels Transfer",
    category: "Private and cross-border transfers",
    location: "Victoria Falls to Radisson Blu, Livingstone Hotel or Protea Hotel, Zambia",
    tags: ["Private", "Cross-border", "Hotel transfer"],
    price: "$65 (1-4 passengers) · $15 per passenger (5+ passengers)",
    priceUnit: "vehicle",
  },
  {
    slug: "livingstone-town-tour",
    name: "Livingstone Town Tour",
    category: "Tours and transfers",
    location: "Livingstone, Zambia",
    tags: ["Private", "Town tour", "Zambia"],
    price: "$100 per person",
    priceUnit: "person",
  },
];
