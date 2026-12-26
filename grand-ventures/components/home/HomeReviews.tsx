const sampleTestimonials = [
  {
    quote:
      "The Falls were breathtaking, and every detail of our trip felt thoughtfully planned.",
    name: "Amina K.",
    date: "12 June 2026",
    dateTime: "2026-06-12",
  },
  {
    quote:
      "The Zambezi sunset cruise was the highlight of our Victoria Falls stay.",
    name: "Daniel R.",
    date: "4 August 2026",
    dateTime: "2026-08-04",
  },
  {
    quote:
      "Our journey from Victoria Falls to Chobe was unforgettable from start to finish.",
    name: "Grace M.",
    date: "19 September 2026",
    dateTime: "2026-09-19",
  },
];

export default function HomeReviews() {
  return (
    <section
      aria-labelledby="home-reviews-heading"
      className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12"
    >
      <header className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-blue">
          Sample testimonials
        </p>
        <h2
          id="home-reviews-heading"
          className="mt-2 text-2xl font-bold text-foreground sm:text-3xl"
        >
          Guest reviews
        </h2>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sampleTestimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="flex h-full flex-col rounded-lg border border-border bg-white p-6 shadow-sm sm:p-8"
          >
            <blockquote className="flex-1 font-serif text-lg leading-snug text-foreground sm:text-lg">
              “{testimonial.quote}”
            </blockquote>
            <footer className="mt-8 border-t border-border pt-4">
              <p className="font-bold text-foreground">{testimonial.name}</p>
              <time
                dateTime={testimonial.dateTime}
                className="mt-1 block text-sm text-muted-foreground"
              >
                {testimonial.date}
              </time>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
