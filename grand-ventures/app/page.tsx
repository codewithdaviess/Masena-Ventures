import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import HomeAbout from "@/components/home/HomeAbout";
import ExperienceCategories from "@/components/experiences/ExperienceCategories";
import FeaturedExperiences from "@/components/home/FeaturedExperiences";
import HomeReviews from "@/components/home/HomeReviews";
import OffersCarousel from "@/components/home/OffersCarousel";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Victoria Falls Experiences, Safaris & Transfers",
  description:
    "Discover Victoria Falls experiences, Zambezi cruises, safaris and transfer options with Masena Grand Ventures.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <ExperienceCategories />
      <HomeAbout />
      <FeaturedExperiences />
      <OffersCarousel />
      <HomeReviews />
    </>
  );
}
