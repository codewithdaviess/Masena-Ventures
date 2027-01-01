import Image from "next/image";
import Link from "next/link";
import { experienceTagSlug } from "@/data/experiences";
import { formatExperiencePrice } from "@/lib/experience-format";
import ActivityReviewSummary from "./ActivityReviewSummary";

export type ExperienceCardData = {
  slug: string;
  title: string;
  rating: number | null;
  reviewCount: number;
  location: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
  description: string;
  tags: string[];
};

type ExperienceCardProps = {
  experience: ExperienceCardData;
  breadcrumbCategory?: string;
  href?: string;
  actionLabel?: string;
  showReviewSummary?: boolean;
  linkTags?: boolean;
};

export default function ExperienceCard({
  experience,
  breadcrumbCategory,
  href,
  actionLabel = "Explore Experience",
  showReviewSummary = true,
  linkTags = true,
}: ExperienceCardProps) {
  const displayDuration = experience.duration.replace(/^approximately\s*/i, "");
  const detailHref =
    href ??
    (breadcrumbCategory
      ? `/experiences/${experience.slug}?fromCategory=${breadcrumbCategory}`
      : `/experiences/${experience.slug}`);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xs border border-border bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-64">
        <Image
          src={experience.image}
          alt={experience.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="mt-2 text-lg font-bold text-primary">
          <Link
            href={detailHref}
            className="after:absolute after:inset-0 after:z-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue group-hover:text-brand-blue"
          >
            {experience.title}
          </Link>
        </h2>
        {showReviewSummary && (
          <ActivityReviewSummary
            activitySlug={experience.slug}
            fallbackRating={experience.rating}
            fallbackReviewCount={experience.reviewCount}
          />
        )}
        <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">
          {experience.description}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
          <div>
            <dt className="text-xs font-regular uppercase tracking-[0.08em] text-muted-foreground">
              Location
            </dt>
            <dd className="mt-1 text-xs font-medium text-primary">
              {experience.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-regular uppercase tracking-[0.08em] text-muted-foreground">
              Duration
            </dt>
            <dd className="mt-1 text-xs font-medium text-primary">
              {displayDuration}
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
              Highlights
            </dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {experience.tags.map((tag) =>
                linkTags ? (
                  <Link
                    key={tag}
                    href={`/experiences/highlights/${experienceTagSlug(tag)}`}
                    className="relative z-10 inline-flex rounded-lg bg-brand-blue/10 px-4 py-2 text-xs font-medium text-brand-blue"
                  >
                    {tag}
                  </Link>
                ) : (
                  <span
                    key={tag}
                    className="inline-flex rounded-lg bg-brand-blue/10 px-4 py-2 text-xs font-medium text-brand-blue"
                  >
                    {tag}
                  </span>
                ),
              )}
            </dd>
          </div>
        </dl>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
          <div>
            <p className="text-xs font-regular uppercase tracking-[0.08em] text-muted-foreground">
              From
            </p>
            <p className="mt-1 text-lg font-semibold text-primary">
              {formatExperiencePrice(experience.price)}
            </p>
          </div>
          <Link
            href={detailHref}
            className="enquire-button relative z-10 bg-brand-blue text-white hover:bg-brand-blue/80"
          >
            {actionLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
