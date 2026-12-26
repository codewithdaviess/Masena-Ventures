import type { Metadata } from "next";
import RouteHeader from "@/components/layout/RouteHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how Masena Grand Ventures handles submitted experience reviews and review moderation.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <RouteHeader title="Privacy Policy" />
      <article className="mx-auto w-full max-w-4xl space-y-8 px-5 py-12 text-sm leading-7 text-muted-foreground sm:px-8 lg:px-12">
        <section>
          <h2 className="font-serif text-xl font-medium text-foreground">
            Activity reviews
          </h2>
          <p className="mt-3">
            When you submit an activity review, we collect the name you provide,
            the activity reviewed, your rating, and your review text. Reviews
            are held for moderation. If approved, your review may be displayed
            publicly with the name you submitted.
          </p>
          <p className="mt-3">
            Review submissions and their moderation status are stored by
            Supabase, our database provider. Pending and rejected submissions
            are not displayed publicly. Public review data is limited to
            approved reviews.
          </p>
        </section>
        <section>
          <h2 className="font-serif text-xl font-medium text-foreground">
            Review moderation
          </h2>
          <p className="mt-3">
            Reviews are not published automatically. An authorized site
            administrator reviews pending submissions in the private Supabase
            project dashboard and changes their status to approved or rejected.
            Review status cannot be changed through the public website.
          </p>
        </section>
      </article>
    </>
  );
}
