import type { MetadataRoute } from "next";
import { experienceCategories } from "@/app/experiences/experience-categories";
import { destinations } from "@/data/destinations";
import { publishedExperiences } from "@/data/experiences";
import { transfers } from "@/data/transfers";
import { SITE_CONTENT_UPDATED_AT, SITE_URL } from "@/lib/site";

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
      publishedExperiences.some(
        (experience) => experience.category === category.slug,
      ),
    )
    .map((category) => `/experiences/category/${category.slug}`);
  const experienceRoutes = publishedExperiences.map((experience) => ({
    route: `/experiences/${experience.slug}`,
    lastModified: experience.updatedAt ?? SITE_CONTENT_UPDATED_AT,
    images: [new URL(experience.image, SITE_URL).toString()],
  }));
  const transferRoutes = transfers.map((transfer) => ({
    route: `/transfers/${transfer.slug}`,
    lastModified: SITE_CONTENT_UPDATED_AT,
  }));
  const destinationRoutes = destinations.map((destination) => ({
    route: `/destinations/${destination.slug}`,
    images: [new URL(destination.image, SITE_URL).toString()],
  }));

  const routes: Array<{
    route: string;
    priority: number;
    lastModified?: string | Date;
    images?: string[];
  }> = [
    ...publicRoutes.map((route) => ({ route, priority: route === "/" ? 1 : 0.7 })),
    ...destinationRoutes.map(({ route, images }) => ({
      route,
      images,
      priority: 0.8,
    })),
    ...categoryRoutes.map((route) => ({ route, priority: 0.7 })),
    ...experienceRoutes.map(({ route, lastModified, images }) => ({
      route,
      lastModified,
      images,
      priority: 0.9,
    })),
    ...transferRoutes.map(({ route, lastModified }) => ({
      route,
      lastModified,
      priority: 0.9,
    })),
  ];

  return routes.map(({ route, lastModified = SITE_CONTENT_UPDATED_AT, images, priority }) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified,
    changeFrequency: "monthly" as const,
    priority,
    ...(images ? { images } : {}),
  }));
}
