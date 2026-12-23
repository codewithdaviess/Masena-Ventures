import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ExperienceCategories from "@/components/experiences/ExperienceCategories";
import FeaturedExperiences from "@/components/home/FeaturedExperiences";

export const metadata: Metadata = {
  title: "Victoria Falls Experiences, Safaris & Transfers",
  description:
    "Discover Victoria Falls experiences, Zambezi cruises, safaris and transfer options with Masena Grand Ventures.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <ExperienceCategories />
      <FeaturedExperiences />
    </>
  );
}
