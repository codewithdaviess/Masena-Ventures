import type { MetadataRoute } from "next";
import { experienceCategories } from "@/app/experiences/experience-categories";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { SITE_URL } from "@/lib/site";

const publicRoutes = [
  "/",
  "/about",
  "/destinations",
  "/transfers",
  "/contact",
  "/privacy",
  "/experiences",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryRoutes = experienceCategories
    .filter((category) =>
      experiences.some((experience) => experience.category === category.slug),
    )
    .map((category) => `/experiences/category/${category.slug}`);
  const experienceRoutes = experiences.map(
    (experience) => `/experiences/${experience.slug}`,
  );
  const destinationRoutes = destinations.map(
    (destination) => `/destinations/${destination.slug}`,
  );

  return [
    ...publicRoutes,
    ...destinationRoutes,
    ...categoryRoutes,
    ...experienceRoutes,
  ].map((route) => ({
    url: new URL(route, SITE_URL).toString(),
  }));
}
