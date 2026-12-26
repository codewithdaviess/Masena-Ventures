import Image from "next/image";
import Link from "next/link";

export default function HomeAbout() {
  return (
    <section
      aria-labelledby="home-about-heading"
      className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10 lg:px-12"
    >
      <div className="grid overflow-hidden rounded-xs bg-muted md:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
          <p className="text-sm font-medium uppercase tracking-[0.15em] text-brand-blue">
            About us
          </p>
          <h2
            id="home-about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Your Victoria Falls journey starts here.
          </h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            Masena Grand Ventures helps you discover the best of Victoria
            Falls, Livingstone and the Zambezi region. From cultural visits
            and river cruises to safaris, scenic flights and private
            transfers, we make it simple to shape a trip around you.
          </p>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            Tell us what you want to experience and we will help you plan an
            unforgettable stay.
          </p>
          <Link
            href="/about"
            className="mt-7 inline-flex w-fit items-center rounded-md bg-brand-blue px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-blue/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            Learn more about us
          </Link>
        </div>
        <div className="relative min-h-75 sm:min-h-95 md:min-h-full">
          <Image
            src="/images/experiences/home-about-zazu.webp"
            alt="Visitors at the Mosi-oa-Tunya Victoria Falls welcome sign"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
