import type { MetadataRoute } from "next";
import { experienceCategories } from "@/app/experiences/experience-categories";
import { destinations } from "@/data/destinations";
import { experienceTagSlug, publishedExperiences } from "@/data/experiences";
import { publishedPackages } from "@/data/packages";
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
  "/offers",
  "/tailor-made-packages",
  "/testimonials",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const categoryRoutes = experienceCategories
    .filter((category) =>
      publishedExperiences.some(
        (experience) => experience.category === category.slug,
      ),
    )
    .map((category) => `/experiences/category/${category.slug}`);
  const highlightRoutes = Array.from(
    new Set(
      publishedExperiences.flatMap((experience) =>
        experience.tags.map((tag) => `/experiences/highlights/${experienceTagSlug(tag)}`),
      ),
    ),
  );
  const experienceRoutes = publishedExperiences.map((experience) => ({
    route: `/experiences/${experience.slug}`,
    lastModified: experience.updatedAt ?? SITE_CONTENT_UPDATED_AT,
    images: [new URL(experience.image, SITE_URL).toString()],
  }));
  const transferRoutes = transfers.map((transfer) => ({
    route: `/transfers/${transfer.slug}`,
    lastModified: SITE_CONTENT_UPDATED_AT,
  }));
  const packageRoutes = publishedPackages.map((travelPackage) => ({
    route: `/offers/${travelPackage.slug}`,
    lastModified: travelPackage.updatedAt ?? SITE_CONTENT_UPDATED_AT,
    images: [new URL(travelPackage.image, SITE_URL).toString()],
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
    ...highlightRoutes.map((route) => ({ route, priority: 0.6 })),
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
    ...packageRoutes.map(({ route, lastModified, images }) => ({
      route,
      lastModified,
      images,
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
