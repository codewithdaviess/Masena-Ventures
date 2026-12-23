import type { Metadata } from "next";
import RouteHeader from "@/components/layout/RouteHeader";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore the destinations featured in Masena Grand Ventures' Victoria Falls, Livingstone and Zambezi experience listings.",
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <RouteHeader title="Destinations" />
      <section className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Explore Victoria Falls and the surrounding region.
          </h2>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            The destinations below reflect the locations currently listed for
            Masena Grand Ventures experiences and transfers. Some activity
            locations are still being confirmed.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-xs border border-border p-6">
            <h3 className="text-xl font-semibold text-foreground">
              Victoria Falls
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              The catalogue includes guided walking tours, Zambezi cruises,
              scenic flights, adventure activities and wildlife experiences in
              and around Victoria Falls.
            </p>
          </article>
          <article className="rounded-xs border border-border p-6">
            <h3 className="text-xl font-semibold text-foreground">
              Livingstone
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Livingstone is listed for Livingstone Island experiences and
              Devil’s Pool, with a private transfer option connecting it to
              Victoria Falls.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
