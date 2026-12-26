import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExperienceGrid from "@/components/experiences/ExperienceGrid";
import RouteHeader from "@/components/layout/RouteHeader";
import { publishedExperiences, experienceTagSlug } from "@/data/experiences";

type ExperienceHighlightPageProps = {
  params: Promise<{ highlight: string }>;
};

export function generateStaticParams() {
  const highlights = new Set(
    publishedExperiences.flatMap((experience) =>
      experience.tags.map(experienceTagSlug),
    ),
  );

  return Array.from(highlights, (highlight) => ({ highlight }));
}

export async function generateMetadata({
  params,
}: ExperienceHighlightPageProps): Promise<Metadata> {
  const { highlight: highlightSlug } = await params;
  const highlight = publishedExperiences
    .flatMap((experience) => experience.tags)
    .find((tag) => experienceTagSlug(tag) === highlightSlug);

  return {
    title: highlight ? `${highlight} Experiences` : "Experience highlights",
    description: highlight
      ? `Browse ${highlight.toLowerCase()} experiences listed by Masena Grand Ventures in Victoria Falls and the surrounding region.`
      : "Browse experience highlights listed by Masena Grand Ventures.",
    ...(highlight && {
      alternates: { canonical: `/experiences/highlights/${highlightSlug}` },
      robots: { index: false, follow: true },
    }),
  };
}

export default async function ExperienceHighlightPage({
  params,
}: ExperienceHighlightPageProps) {
  const { highlight: highlightSlug } = await params;
  const matchingExperiences = publishedExperiences.filter((experience) =>
    experience.tags.some(
      (tag) => experienceTagSlug(tag) === highlightSlug,
    ),
  );
  const highlight = matchingExperiences[0]?.tags.find(
    (tag) => experienceTagSlug(tag) === highlightSlug,
  );

  if (!highlight) {
    notFound();
  }

  return (
    <>
      <RouteHeader
        title={`${highlight} Experiences`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Experiences", href: "/experiences" },
          { label: highlight },
        ]}
      />
      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <ExperienceGrid
          key={highlightSlug}
          experiences={matchingExperiences}
        />
      </section>
    </>
  );
}
