"use client";

import { useEffect, useRef, useState } from "react";
import { calculateAverageRating, isPublicReview } from "@/lib/reviews";

type ActivityReviewSummaryProps = {
  activitySlug: string;
  fallbackRating: number | null;
  fallbackReviewCount: number;
};

type SummaryState = {
  status: "loading" | "available" | "unavailable";
  rating: number | null;
  count: number;
};

function RatingText({ rating, count }: { rating: number; count: number }) {
  return (
    <p
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5 from ${count} reviews`}
      className="mt-3 flex items-center gap-1 text-xs text-brand-blue"
    >
      <span>{rating.toFixed(1)}</span>
      <span aria-hidden="true">★</span>
      <span>{count} {count === 1 ? "review" : "reviews"}</span>
    </p>
  );
}

export default function ActivityReviewSummary({
  activitySlug,
  fallbackRating,
  fallbackReviewCount,
}: ActivityReviewSummaryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [summary, setSummary] = useState<SummaryState>({
    status: "loading",
    rating: fallbackRating,
    count: fallbackReviewCount,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    let isMounted = true;
    let controller: AbortController | null = null;

    async function loadReviews() {
      controller = new AbortController();
      try {
        const response = await fetch(
          `/api/reviews?activity=${encodeURIComponent(activitySlug)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error("Reviews could not be loaded.");
        }

        const payload: unknown = await response.json();
        if (
          !payload ||
          typeof payload !== "object" ||
          !("available" in payload) ||
          !("reviews" in payload) ||
          typeof payload.available !== "boolean" ||
          !Array.isArray(payload.reviews) ||
          !payload.reviews.every(isPublicReview)
        ) {
          throw new Error("The review response was invalid.");
        }

        if (!isMounted) {
          return;
        }
        if (!payload.available) {
          setSummary({ status: "unavailable", rating: null, count: 0 });
          return;
        }

        setSummary({
          status: "available",
          rating: calculateAverageRating(payload.reviews),
          count: payload.reviews.length,
        });
      } catch {
        if (isMounted && !controller?.signal.aborted) {
          setSummary({ status: "unavailable", rating: null, count: 0 });
        }
      }
    }

    if (typeof IntersectionObserver === "undefined") {
      void loadReviews();
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            void loadReviews();
          }
        },
        { rootMargin: "200px" },
      );
      observer.observe(container);

      return () => {
        isMounted = false;
        controller?.abort();
        observer.disconnect();
      };
    }

    return () => {
      isMounted = false;
      controller?.abort();
    };
  }, [activitySlug]);

  return (
    <div ref={containerRef} aria-live="polite">
      {summary.status === "available" &&
        (summary.rating === null ? (
          <p className="mt-3 text-xs text-muted-foreground">No reviews yet</p>
        ) : (
          <RatingText rating={summary.rating} count={summary.count} />
        ))}
      {summary.status === "loading" &&
        summary.rating !== null &&
        summary.count > 0 && (
          <RatingText rating={summary.rating} count={summary.count} />
        )}
    </div>
  );
}
