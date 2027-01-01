import type { Metadata } from "next";
import Script from "next/script";
import ExperienceCard, {
  type ExperienceCardData,
} from "@/components/experiences/ExperienceCard";
import RouteHeader from "@/components/layout/RouteHeader";
import { transfers } from "@/data/transfers";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Transfers",
  description:
    "Explore private airport and cross-border transfer options between Victoria Falls, Livingstone and Kazungula with Masena Grand Ventures.",
  path: "/transfers",
});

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
        price: transfer.price,
        image: "/images/placeholders/experience-placeholder.svg",
        imageAlt: "Transfer details coming soon",
        description:
          "Private transfer with passenger-based pricing. Contact us to confirm availability and arrange your journey.",
        tags: transfer.tags,
      },
    ]),
  );

  return (
    <>
      <Script
        async
        src="https://www.googletagmanager.com/gtm.js?id=GTM-MK9C8P4K"
        strategy="afterInteractive"
      />
      <Script id="google-tag-manager-data-layer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        `}
      </Script>
      <Script
        src="https://elfsightcdn.com/platform.js"
        strategy="afterInteractive"
      />
      <RouteHeader
        title="Transfers"
        description="Browse the airport, private and cross-border transfer options currently listed. Routes, schedules, vehicle details, availability and prices must be confirmed with our team before travel."
      />
      <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:px-12">
        <div
          className="elfsight-app-9b6104aa-28ac-4909-89b3-c6898f289c2d"
          data-elfsight-app-lazy
        />
      </div>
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
                      href={`/transfers/${transfer.slug}`}
                      actionLabel="View transfer"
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
