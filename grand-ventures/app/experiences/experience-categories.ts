export const experienceCategories = [
  { slug: "adrenalin", name: "Adrenaline" },
  { slug: "safari", name: "Safari" },
  { slug: "air", name: "Air" },
  { slug: "river", name: "River" },
  { slug: "tours", name: "Tours" },
  { slug: "transfers", name: "Transfers" },
  { slug: "accommodation", name: "Accommodation" },
] as const;

export type ExperienceCategorySlug =
  (typeof experienceCategories)[number]["slug"];
