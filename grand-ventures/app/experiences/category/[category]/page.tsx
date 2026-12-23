import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ExperienceGrid from "@/components/experiences/ExperienceGrid";
import RouteHeader from "@/components/layout/RouteHeader";
import { experienceCategories } from "../../experience-categories";
import { experiences } from "@/data/experiences";

type ExperienceCategoryPageProps = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return experienceCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: ExperienceCategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = experienceCategories.find(
    (item) => item.slug === categorySlug,
  );

  return {
    title: category?.name ?? "Experience category",
    description: category
      ? `Browse ${category.name.toLowerCase()} experiences listed by Masena Grand Ventures in Victoria Falls and the surrounding region.`
      : "Browse experiences listed by Masena Grand Ventures.",
    ...(category && {
      alternates: { canonical: `/experiences/category/${category.slug}` },
      robots: { index: false, follow: true },
    }),
  };
}

export default async function ExperienceCategoryPage({
  params,
}: ExperienceCategoryPageProps) {
  const { category: categorySlug } = await params;
  const category = experienceCategories.find(
    (item) => item.slug === categorySlug,
  );

  if (!category) {
    notFound();
  }

  const categoryExperiences = experiences.filter(
    (experience) => experience.category === category.slug,
  );

  return (
    <>
      <RouteHeader
        title={category.name}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Experiences", href: "/experiences" },
          { label: category.name },
        ]}
      />
      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        {categoryExperiences.length > 0 ? (
          <ExperienceGrid
            key={category.slug}
            experiences={categoryExperiences}
            breadcrumbCategory={category.slug}
          />
        ) : (
          <div className="py-12 text-center">
            <p className="text-xl font-semibold text-foreground">
              {category.name} experiences are coming soon.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Check back soon or contact us to plan your trip.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex rounded-md bg-brand-blue px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue/80"
            >
              Contact us
            </Link>
          </div>
        )}
      </section>
    </>
  );
}
