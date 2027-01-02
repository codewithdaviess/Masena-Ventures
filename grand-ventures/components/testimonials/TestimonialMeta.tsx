import type { Testimonial } from "@/data/testimonials";

type TestimonialMetaProps = Pick<Testimonial, "activity" | "rating">;

export default function TestimonialMeta({
  activity,
  rating,
}: TestimonialMetaProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">
        {activity}
      </p>
      <p
        className="text-sm text-amber-600"
        aria-label={`${rating} out of 5 stars`}
      >
        {"★".repeat(rating)}
      </p>
    </div>
  );
}
