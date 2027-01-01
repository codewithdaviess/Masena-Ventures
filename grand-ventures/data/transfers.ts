export type TransferCategory =
  | "Airport transfers"
  | "Private and cross-border transfers";

export type Transfer = {
  slug: string;
  name: string;
  category: TransferCategory;
  location: string;
  tags: string[];
  price: string;
  priceUnit: "vehicle";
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
];
