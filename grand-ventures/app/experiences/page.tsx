import type { Metadata } from "next";
import RouteHeader from "@/components/layout/RouteHeader";
import ExperienceGrid from "@/components/experiences/ExperienceGrid";
import { publishedExperiences } from "@/data/experiences";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Experiences",
  description:
    "Browse cultural experiences, Zambezi cruises, scenic flights, adventure activities and safaris listed by Masena Grand Ventures.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  return (
    <>
      <RouteHeader title="Experiences" />
      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="max-w-3xl">
          <h2 className="text-lg font-bold text-foreground sm:text-2xl">
            Explore unforgettable experiences across Southern Africa.
          </h2>
          <p className="mt-3 text-sm font-medium text-secondary">
            Discover cultural encounters, wildlife adventures, scenic journeys
            and relaxing activities for every kind of traveller.
          </p>
        </div>
        <div className="mt-10">
          <ExperienceGrid experiences={publishedExperiences} />
        </div>
      </section>
    </>
  );
}
