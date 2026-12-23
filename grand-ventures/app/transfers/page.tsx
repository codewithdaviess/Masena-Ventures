import type { Metadata } from "next";
import ExperienceCard, {
  type ExperienceCardData,
} from "@/components/experiences/ExperienceCard";
import RouteHeader from "@/components/layout/RouteHeader";
import { transfers } from "@/data/transfers";

export const metadata: Metadata = {
  title: "Transfers",
  description:
    "Explore private airport and cross-border transfer options between Victoria Falls, Livingstone and Kazungula with Masena Grand Ventures.",
  alternates: { canonical: "/transfers" },
  openGraph: {
    type: "website",
    title: "Victoria Falls and Cross-Border Transfers",
    url: "/transfers",
    description:
      "View transfer options for Victoria Falls Airport, Livingstone and Kazungula. Contact Masena Grand Ventures to confirm current details.",
  },
};

export default function TransfersPage() {
  const categories = Array.from(
    new Set(transfers.map((transfer) => transfer.category)),
  );
  const transferCards: Record<string, ExperienceCardData> = Object.fromEntries(
    transfers.map((transfer) => [
      transfer.slug,
      {
        slug: transfer.slug,
        title: transfer.name,
        rating: null,
        reviewCount: 0,
        location: transfer.location,
        duration: "To be confirmed",
        price: "To be confirmed",
        image: "/images/placeholders/experience-placeholder.svg",
        imageAlt: "Transfer details coming soon",
        description:
          "Route details, availability and pricing for this transfer have not yet been confirmed. Contact us for current information.",
        tags: transfer.tags,
      },
    ]),
  );

  return (
    <>
      <RouteHeader
        title="Transfers"
        description="Browse the airport, private and cross-border transfer options currently listed. Routes, schedules, vehicle details, availability and prices must be confirmed with our team before travel."
      />
      <section
        aria-label="Available transfer categories"
        className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12"
      >
        <div className="space-y-12">
          {categories.map((category) => (
            <section key={category} aria-labelledby={`category-${category}`}>
              <h3
                id={`category-${category}`}
                className="border-b border-border pb-3 text-xl font-semibold text-foreground"
              >
                {category}
              </h3>
              <div className="mt-5 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {transfers
                  .filter((transfer) => transfer.category === category)
                  .map((transfer) => (
                    <ExperienceCard
                      key={transfer.slug}
                      experience={transferCards[transfer.slug]}
                      href="/contact"
                      actionLabel="Ask about transfer"
                      showReviewSummary={false}
                      linkTags={false}
                    />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
