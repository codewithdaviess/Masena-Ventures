import type { Metadata } from "next";
import RouteHeader from "@/components/layout/RouteHeader";
import TestimonialMeta from "@/components/testimonials/TestimonialMeta";
import { testimonials } from "@/data/testimonials";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Testimonials", description: "Read testimonials from travellers who explored Victoria Falls and the surrounding region with Masena Grand Ventures.", path: "/testimonials" });

export default function TestimonialsPage() {
  return (
    <>
      <RouteHeader title="Testimonials" description="Stories and feedback from travellers who have experienced Southern Africa with Masena Grand Ventures." />
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="flex h-full flex-col rounded-lg border border-border bg-white p-6 shadow-sm sm:p-8">
            <TestimonialMeta activity={testimonial.activity} rating={testimonial.rating} />
            <h2 className="mt-4 text-lg font-semibold text-foreground">{testimonial.title}</h2>
            <blockquote className="mt-3 flex-1 font-serif text-lg leading-snug text-foreground">“{testimonial.quote}”</blockquote>
            <footer className="mt-8 border-t border-border pt-4"><p className="font-bold text-foreground">{testimonial.name}</p><time dateTime={testimonial.dateTime} className="mt-1 block text-sm text-muted-foreground">Submitted {testimonial.submittedDate}</time></footer>
          </article>
        ))}
      </section>
    </>
  );
}
