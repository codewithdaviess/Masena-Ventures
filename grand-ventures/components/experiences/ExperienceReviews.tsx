"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import {
  calculateAverageRating,
  isPublicReview,
  type PublicReview,
} from "@/lib/reviews";

type ExperienceReviewsProps = {
  experienceSlug: string;
  fallbackRating: number | null;
  fallbackReviewCount: number;
};

type ReviewsResponse = {
  available: boolean;
  reviews: PublicReview[];
};

function parseReviewsResponse(value: unknown): ReviewsResponse | null {
  if (
    !value ||
    typeof value !== "object" ||
    !("available" in value) ||
    !("reviews" in value) ||
    typeof value.available !== "boolean" ||
    !Array.isArray(value.reviews) ||
    !value.reviews.every(isPublicReview)
  ) {
    return null;
  }

  return { available: value.available, reviews: value.reviews };
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating.toFixed(1)} out of 5`}
      className="inline-flex gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={index < rating ? "text-brand-blue" : "text-border"}
        >
          ★
        </span>
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: PublicReview }) {
  return (
    <article className="rounded-lg border border-border p-4">
      <ReviewStars rating={review.rating} />
      <p className="mt-3 text-sm leading-6 text-muted-foreground">
        {review.content}
      </p>
      <p className="mt-4 font-medium text-foreground">{review.author}</p>
    </article>
  );
}

export default function ExperienceReviews({
  experienceSlug,
  fallbackRating,
  fallbackReviewCount,
}: ExperienceReviewsProps) {
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [reviewStatus, setReviewStatus] = useState<
    "loading" | "available" | "unavailable"
  >("loading");
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [content, setContent] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const allReviewsDialogRef = useRef<HTMLDialogElement>(null);
  const writeReviewDialogRef = useRef<HTMLDialogElement>(null);
  const submitControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    async function loadReviews() {
      try {
        const response = await fetch(
          `/api/reviews?activity=${encodeURIComponent(experienceSlug)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error("Reviews could not be loaded.");
        }
        const payload = parseReviewsResponse(await response.json());
        if (!payload) {
          throw new Error("The review response was invalid.");
        }
        if (!isMounted) {
          return;
        }

        if (!payload.available) {
          setReviewStatus("unavailable");
          return;
        }

        setReviews(payload.reviews);
        setReviewStatus("available");
      } catch {
        if (isMounted && !controller.signal.aborted) {
          setReviewStatus("unavailable");
        }
      }
    }

    void loadReviews();
    return () => {
      isMounted = false;
      controller.abort();
      submitControllerRef.current?.abort();
    };
  }, [experienceSlug]);

  const averageRating = calculateAverageRating(reviews);
  const visibleReviews = reviews.slice(0, 3);
  const fallbackSummary =
    reviewStatus === "loading" &&
    fallbackRating !== null &&
    fallbackReviewCount > 0;

  function closeOnBackdrop(
    event: MouseEvent<HTMLDialogElement>,
  ) {
    if (event.target === event.currentTarget) {
      event.currentTarget.close();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    const trimmedContent = content.trim();
    const selectedRating = Number(rating);

    if (!trimmedName) {
      setFormError("Enter your name.");
      return;
    }
    if (!rating || !Number.isInteger(selectedRating) || selectedRating < 1 || selectedRating > 5) {
      setFormError("Choose a rating from 1 to 5.");
      return;
    }
    if (!trimmedContent) {
      setFormError("Write a review before submitting.");
      return;
    }
    if (Array.from(trimmedName).length > 100) {
      setFormError("Your name must be 100 characters or fewer.");
      return;
    }
    if (Array.from(trimmedContent).length > 2000) {
      setFormError("Your review must be 2,000 characters or fewer.");
      return;
    }

    const controller = new AbortController();
    submitControllerRef.current = controller;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          activity: experienceSlug,
          name: trimmedName,
          rating: selectedRating,
          review: trimmedContent,
        }),
        signal: controller.signal,
      });
      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }
      const message =
        payload &&
        typeof payload === "object" &&
        "message" in payload &&
        typeof payload.message === "string"
          ? payload.message
          : null;

      if (!response.ok) {
        throw new Error(message ?? "We could not submit your review. Please try again.");
      }
      if (controller.signal.aborted) {
        return;
      }

      setSuccessMessage(
        message ??
          "Thank you. Your review has been submitted and is awaiting approval.",
      );
      setName("");
      setRating("");
      setContent("");
    } catch (error) {
      if (!controller.signal.aborted) {
        setFormError(
          error instanceof Error
            ? error.message
            : "We could not submit your review. Please try again.",
        );
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsSubmitting(false);
        submitControllerRef.current = null;
      }
    }
  }

  function openWriteDialog() {
    setFormError("");
    setSuccessMessage("");
    writeReviewDialogRef.current?.showModal();
  }

  return (
    <section aria-labelledby="experience-reviews-heading">
      <p className="text-sm font-medium text-brand-blue">
        What other travellers are saying
      </p>
      <div className="mt-2 flex items-center justify-between gap-3">
        <h2
          id="experience-reviews-heading"
          className="font-serif text-lg font-medium text-foreground"
        >
          Reviews
        </h2>
        <button
          type="button"
          onClick={openWriteDialog}
          className="inline-flex min-h-10 items-center justify-center rounded-xs bg-brand-blue px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blue/80"
        >
          Write a review
        </button>
      </div>

      {reviewStatus === "unavailable" ? (
        <p className="mt-4 text-sm text-muted-foreground">
          Reviews are temporarily unavailable. Please try again later.
        </p>
      ) : reviewStatus === "available" && reviews.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">No reviews yet.</p>
      ) : (
        <>
          {(averageRating !== null || fallbackSummary) && (
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="font-semibold text-foreground">
                {(averageRating ?? fallbackRating)?.toFixed(1)}
              </span>
              <span
                role="img"
                aria-label={`${Math.round(averageRating ?? fallbackRating ?? 0)} out of 5 stars`}
                className="inline-flex gap-0.5"
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={
                      index < Math.round(averageRating ?? fallbackRating ?? 0)
                        ? "text-brand-blue"
                        : "text-border"
                    }
                  >
                    ★
                  </span>
                ))}
              </span>
              <span className="text-muted-foreground">
                {averageRating !== null
                  ? `${reviews.length} ${reviews.length === 1 ? "review" : "reviews"}`
                  : `${fallbackReviewCount} ${fallbackReviewCount === 1 ? "review" : "reviews"}`}
              </span>
            </div>
          )}
          {visibleReviews.length > 0 && (
            <div className="mt-4 space-y-3">
              {visibleReviews.map((review, index) => (
                <ReviewCard key={`${review.author}-${index}`} review={review} />
              ))}
            </div>
          )}
          {reviews.length > 3 && (
            <button
              type="button"
              onClick={() => allReviewsDialogRef.current?.showModal()}
              className="mt-4 text-sm font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
            >
              Read more
            </button>
          )}
        </>
      )}

      <dialog
        ref={allReviewsDialogRef}
        aria-labelledby="all-reviews-title"
        onClick={closeOnBackdrop}
        className="fixed inset-0 m-auto max-h-[85dvh] w-[min(90vw,42rem)] overflow-y-auto rounded-xs bg-white p-5 text-foreground shadow-xl backdrop:bg-black/50 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="all-reviews-title" className="font-serif text-xl font-medium">
            All reviews
          </h2>
          <button
            type="button"
            onClick={() => allReviewsDialogRef.current?.close()}
            className="min-h-10 rounded-xs border border-border px-4 text-sm font-medium"
          >
            Close
          </button>
        </div>
        <div className="mt-5 space-y-3">
          {reviews.map((review, index) => (
            <ReviewCard key={`${review.author}-${index}`} review={review} />
          ))}
        </div>
      </dialog>

      <dialog
        ref={writeReviewDialogRef}
        aria-labelledby="write-review-title"
        onClick={closeOnBackdrop}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[min(90vw,36rem)] overflow-y-auto rounded-xs bg-white p-5 text-foreground shadow-xl backdrop:bg-black/50 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="write-review-title" className="font-serif text-xl font-medium">
            Write a review
          </h2>
          <button
            type="button"
            onClick={() => writeReviewDialogRef.current?.close()}
            aria-label="Close review form"
            className="min-h-10 rounded-xs border border-border px-4 text-sm font-medium"
          >
            Close
          </button>
        </div>
        {successMessage ? (
          <div className="mt-6" role="status">
            <p className="text-sm leading-6 text-foreground">{successMessage}</p>
            <button
              type="button"
              onClick={() => writeReviewDialogRef.current?.close()}
              className="mt-5 min-h-10 rounded-xs bg-brand-blue px-4 py-2 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmit} className="mt-6 grid gap-5">
            <label className="grid gap-2 text-sm font-medium">
              Your name
              <input
                autoComplete="name"
                maxLength={100}
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="min-h-11 rounded-xs border border-border px-3 font-normal"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Rating
              <select
                required
                value={rating}
                onChange={(event) => setRating(event.target.value)}
                className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal"
              >
                <option value="">Select a rating</option>
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} {value === 1 ? "star" : "stars"}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Your review
              <textarea
                maxLength={2000}
                required
                rows={5}
                value={content}
                onChange={(event) => setContent(event.target.value)}
                className="rounded-xs border border-border px-3 py-2 font-normal"
              />
            </label>
            {formError && (
              <p role="alert" className="text-sm text-red-700">
                {formError}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-11 w-fit rounded-xs bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-blue/80 disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Submitting…" : "Submit review"}
            </button>
          </form>
        )}
      </dialog>
    </section>
  );
}
