import Link from "next/link";
import TestimonialMeta from "@/components/testimonials/TestimonialMeta";
import { testimonials } from "@/data/testimonials";

export default function HomeReviews() {
  return (
    <section
      aria-labelledby="home-reviews-heading"
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
    >
      <header className="mb-8">
        <h2
          id="home-reviews-heading"
          className="text-lg font-bold text-foreground sm:text-2xl"
        >
          Testimonials &amp; Reviews
        </h2>
        <p className="mt-3 text-sm font-medium text-secondary">
          Find inspiration for your Victoria Falls journey.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.slice(0, 3).map((testimonial) => (
          <article
            key={testimonial.name}
            className="flex h-full flex-col rounded-lg border border-border bg-white p-6 shadow-sm sm:p-8"
          >
            <TestimonialMeta
              activity={testimonial.activity}
              rating={testimonial.rating}
            />
            <h3 className="text-lg font-semibold text-foreground">
              {testimonial.title}
            </h3>
            <blockquote className="mt-3 flex-1 font-serif text-lg leading-snug text-foreground sm:text-lg">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <footer className="mt-8 border-t border-border pt-4">
              <p className="font-bold text-foreground">{testimonial.name}</p>
              <time
                dateTime={testimonial.dateTime}
                className="mt-1 block text-sm text-muted-foreground"
              >
                {testimonial.submittedDate}
              </time>
            </footer>
          </article>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/testimonials"
          className="text-sm font-semibold text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
        >
          View all testimonials
        </Link>
      </div>
    </section>
  );
}
