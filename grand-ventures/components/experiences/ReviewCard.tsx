import type { PublicReview } from "@/lib/reviews";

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

export default function ReviewCard({ review }: { review: PublicReview }) {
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
