import Image from "next/image";
import Link from "next/link";

export default function OffersCarousel() {
  return (
    <section
      aria-labelledby="home-offers-heading"
      className="w-full px-5 py-14 sm:px-8 sm:py-16 lg:px-12"
    >
      <div className="mx-auto w-full max-w-7xl">
        <div className="relative min-h-[420px] overflow-hidden rounded-xs sm:min-h-[500px]">
          <Image
            src="/images/experiences/victoria-falls-adventure-escape.webp"
            alt="Victoria Falls adventure experiences and scenery"
            fill
            sizes="(min-width: 1280px) 1216px, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
          <div className="relative z-10 flex min-h-[420px] max-w-2xl flex-col justify-center px-6 py-12 text-white sm:min-h-[500px] sm:px-12 lg:px-16">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
              Multi-day journeys
            </p>
            <h2
              id="home-offers-heading"
              className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl"
            >
              Go beyond a single experience.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
              Discover curated multi-day escapes and tailor-made packages that
              bring together Victoria Falls, the Zambezi, safari destinations,
              accommodation and seamless transfers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/offers"
                className="rounded-xs bg-white px-5 py-3 text-sm font-semibold text-primary hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                View packages
              </Link>
              <Link
                href="/tailor-made-packages"
                className="rounded-xs border border-white px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Create your own journey
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
