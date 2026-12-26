import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RouteHeader from "@/components/layout/RouteHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Masena Grand Ventures, with Victoria Falls and Livingstone experiences, Zambezi activities, safaris and transfer options.",
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    title: "About Masena Grand Ventures",
    url: "/about",
    description:
      "Explore Victoria Falls and the surrounding region through experiences, safaris and transfer options listed by Masena Grand Ventures.",
  },
};

export default function AboutPage() {
  return (
    <>
      <RouteHeader title="About Us" />
      <article className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <section
          aria-labelledby="about-intro"
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-brand-blue">
            About Masena Grand Ventures
          </p>
          <h2
            id="about-intro"
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Discover Victoria Falls and the region around it.
          </h2>
          <p className="mt-6 text-base leading-7 text-muted-foreground">
            Masena Grand Ventures is based in Victoria Falls, Zimbabwe. The
            experiences and travel options listed here span Victoria Falls,
            Livingstone and the Zambezi region, from cultural visits and river
            cruises to scenic flights, safaris and private transfers.
          </p>
        </section>

        <figure className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-xs">
          <Image
            src="/images/experiences/about-us.jpeg"
            alt="Guests and a Masena Grand Ventures guide overlooking Victoria Falls"
            width={1600}
            height={1200}
            sizes="(min-width: 1024px) 64rem, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
            className="h-auto w-full object-cover"
          />
        </figure>

        <section
          aria-labelledby="what-we-list"
          className="mx-auto mt-14 grid max-w-5xl gap-10 border-t border-border pt-10 md:grid-cols-2"
        >
          <div>
            <h2
              id="what-we-list"
              className="text-xl font-semibold text-foreground"
            >
              Experiences to explore
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Browse the current collection of cultural experiences, Zambezi
              cruises, adventure activities, scenic flights and wildlife
              experiences. Each listing includes the information currently
              available; details still being confirmed are identified as such.
            </p>
            <Link
              href="/experiences"
              className="mt-5 inline-flex font-medium text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
            >
              Browse experiences
            </Link>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Getting around
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The transfer options currently listed include Victoria Falls
              Airport, Livingstone and the Kazungula border. Contact us to
              confirm the route, availability and price for your travel dates.
            </p>
            <Link
              href="/transfers"
              className="mt-5 inline-flex font-medium text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
            >
              View transfer options
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="about-contact"
          className="mx-auto mt-14 max-w-3xl rounded-xs bg-muted p-8 text-center"
        >
          <h2
            id="about-contact"
            className="text-2xl font-semibold text-foreground"
          >
            Planning a visit?
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Share your plans with us and contact the team directly to check
            current details.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-5 text-sm font-medium">
            <a
              href="tel:+263779855169"
              className="text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
            >
              +263 77 985 5169
            </a>
            <a
              href="mailto:muleyapanel@gmail.com"
              className="text-brand-blue underline underline-offset-4 hover:text-brand-blue/80"
            >
              muleyapanel@gmail.com
            </a>
          </div>
        </section>
      </article>
    </>
  );
}
