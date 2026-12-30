import type { Metadata } from "next";
import ContactEnquiryForm from "@/components/contact/ContactEnquiryForm";
import RouteHeader from "@/components/layout/RouteHeader";
import { destinations } from "@/data/destinations";
import { experienceCatalog } from "@/data/experience-catalog";
import { transfers } from "@/data/transfers";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Masena Grand Ventures about your travel plans and experiences in Victoria Falls.",
  path: "/contact",
  image: "/images/experiences/villagetour19.jpeg",
  imageAlt: "Guests at a Victoria Falls rainforest viewpoint",
});

export default function ContactPage() {
  return (
    <>
      <RouteHeader
        title="Contact Us"
        backgroundImage="/images/experiences/villagetour19.jpeg"
      />
      <section
        aria-labelledby="contact-heading"
        className="px-5 py-16 text-foreground sm:px-8 sm:py-20 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl">
            <header className="text-center">
              <p className="text-sm font-medium tracking-[0.15em] text-brand-blue">
                Travel enquiry
              </p>
              <h2
                id="contact-heading"
                className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl"
              >
                Let’s plan your journey.
              </h2>
              <address className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm not-italic text-muted-foreground">
                <span>4899 Chinotimba (Chinotimba Township), Victoria Falls, Matabeleland North Province, Zimbabwe</span>
                <a
                  href="tel:+263779855169"
                  className="underline underline-offset-2 hover:text-brand-blue"
                >
                  +263 77 985 5169
                </a>
                <a
                  href="mailto:muleyapanel@gmail.com"
                  className="underline underline-offset-2 hover:text-brand-blue"
                >
                  muleyapanel@gmail.com
                </a>
              </address>
            </header>

            <ContactEnquiryForm
              experiences={experienceCatalog}
              transfers={transfers}
              destinations={destinations}
            />
          </div>
        </div>
      </section>
    </>
  );
}
