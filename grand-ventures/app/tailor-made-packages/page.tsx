import type { Metadata } from "next";
import Link from "next/link";
import RouteHeader from "@/components/layout/RouteHeader";
import ExperienceItinerary from "@/components/experiences/ExperienceItinerary";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({ title: "Tailor-made Packages", description: "Work with Masena Grand Ventures to create a tailor-made Victoria Falls, safari or Southern Africa travel package.", path: "/tailor-made-packages" });

const planningSteps = [
  { title: "Step 1", description: "Tell us your dates, preferred destinations, group size and travel style." },
  { title: "Step 2", description: "We match experiences, transfers, accommodation and safari options to your priorities." },
  { title: "Step 3", description: "Review the proposed itinerary and adjust the pace, activities and inclusions with our team." },
  { title: "Step 4", description: "Confirm your tailored journey and receive the final travel details before departure." },
];

export default function TailorMadePackagesPage() {
  return (
    <>
      <RouteHeader title="Tailor-made Packages" description="A travel plan built around your dates, interests and pace." />
      <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-3 lg:px-12">
        <div className="space-y-8 lg:col-span-2">
          <div><h2 className="text-2xl font-semibold text-foreground">Your journey, your way</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">Combine Victoria Falls, Zambezi River experiences, Chobe, Hwange and transfers into a package designed around the way you want to travel.</p></div>
          <ExperienceItinerary items={planningSteps} />
        </div>
        <aside className="self-start rounded-xs border border-border bg-white p-6 shadow-sm"><h2 className="text-lg font-semibold text-foreground">Start planning</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Share your dates and ideas with our team and we will help shape the itinerary.</p><Link href="/contact" className="mt-6 inline-flex rounded-xs bg-brand-blue px-5 py-3 text-sm font-semibold text-white hover:bg-brand-blue/80">Send an enquiry</Link></aside>
      </section>
    </>
  );
}
