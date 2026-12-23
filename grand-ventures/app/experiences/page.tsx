import type { Metadata } from "next";
import RouteHeader from "@/components/layout/RouteHeader";
import ExperienceGrid from "@/components/experiences/ExperienceGrid";
import { experiences } from "@/data/experiences";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Browse cultural experiences, Zambezi cruises, scenic flights, adventure activities and safaris listed by Masena Grand Ventures.",
  alternates: { canonical: "/experiences" },
  robots: { index: false, follow: true },
};

export default function ExperiencesPage() {
  return (
    <>
      <RouteHeader title="Experiences" />
      <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <ExperienceGrid experiences={experiences} />
      </section>
    </>
  );
}
