
import Image from "next/image";
import Link from "next/link";

const hero = {
  backgroundImage: "/images/experiences/wild-zimbabwe-and-botswana.jpg",
};

export default function Hero() {
  return (
    <section
      className="relative flex min-h-187.5 items-center justify-center"
    >
      <Image
        src={hero.backgroundImage}
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        preload
        fetchPriority="high"
        className="object-cover"
      />
      {/* Dark overlay for text readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/40"
      />

      {/* Hero content: heading and paragraph stay together */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 text-center">

        {/* Main heading */}
        <h1 className="text-5xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Discover the Extraordinary.
        </h1>

        {/* Supporting paragraph */}
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white sm:text-md">
          Explore Victoria Falls and beyond through unforgettable day trips,
          multi-day journeys, thrilling activities and seamless transport
          experiences.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Primary CTA */}
          <Link
            href="/experiences"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-blue bg-brand-blue px-8 py-4 text-sm font-regular text-white transition hover:bg-brand-blue/80 hover:text-brand-white "
          >
            Explore Experiences
          </Link>

          {/* Secondary CTA */}
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border border-white px-8 py-4 text-sm text-white transition hover:bg-white hover:text-black/80"
          >
            Plan Your Trip
          </Link>
        </div>
      </div>
    </section>
  );
}
