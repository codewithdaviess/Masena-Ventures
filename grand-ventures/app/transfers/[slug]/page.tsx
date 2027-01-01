import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import { transfers } from "@/data/transfers";
import { absoluteUrl, breadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

type TransferPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return transfers.map((transfer) => ({ slug: transfer.slug }));
}

function getTransfer(slug: string) {
  return transfers.find((transfer) => transfer.slug === slug);
}

export async function generateMetadata({
  params,
}: TransferPageProps): Promise<Metadata> {
  const { slug } = await params;
  const transfer = getTransfer(slug);

  if (!transfer) {
    return { title: "Transfer" };
  }

  return createPageMetadata({
    title: `${transfer.name} | Victoria Falls Transfers`,
    description: `Arrange a ${transfer.name.toLowerCase()} with Masena Grand Ventures. View the route, pricing guidance and enquiry details for your Victoria Falls journey.`,
    path: `/transfers/${transfer.slug}`,
  });
}

export default async function TransferPage({ params }: TransferPageProps) {
  const { slug } = await params;
  const transfer = getTransfer(slug);

  if (!transfer) {
    notFound();
  }

  const path = `/transfers/${transfer.slug}`;
  const serviceLabel = transfer.priceUnit === "person" ? "Town tour" : "Private transfer";
  const description = `Arrange a ${transfer.name.toLowerCase()} with Masena Grand Ventures. We can confirm availability, ${transfer.priceUnit === "person" ? "tour details" : "vehicle details, schedules"} and the final price for your travel dates.`;
  const transferJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: transfer.name,
    description,
    serviceType: serviceLabel,
    areaServed: transfer.location,
    provider: {
      "@type": "TravelAgency",
      name: "Masena Grand Ventures",
      url: absoluteUrl("/"),
    },
    url: absoluteUrl(path),
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:px-12">
      <JsonLd data={transferJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Transfers", path: "/transfers" },
          { name: transfer.name },
        ])}
      />
      <div className="mb-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Transfers", href: "/transfers" },
            { label: transfer.name },
          ]}
        />
      </div>
      <article className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-blue">
          {transfer.category}
        </p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
          {transfer.name}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
          {description}
        </p>

        <dl className="mt-10 grid gap-6 border-y border-border py-7 sm:grid-cols-3">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Route
            </dt>
            <dd className="mt-2 text-sm font-medium text-primary">
              {transfer.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Transfer type
            </dt>
            <dd className="mt-2 text-sm font-medium text-primary">
              {serviceLabel} / passenger-based pricing
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              Pricing guidance
            </dt>
            <dd className="mt-2 text-sm font-medium text-primary">
              {transfer.price}
            </dd>
          </div>
        </dl>

        <section className="mt-10" aria-labelledby="transfer-details">
          <h2 id="transfer-details" className="text-2xl font-semibold text-primary">
            Plan your {transfer.name.toLowerCase()}
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Tell us your travel date, passenger count, collection point and destination. Our team will confirm the most suitable vehicle, border or airport requirements, availability and the final quote.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Transfer features">
            {transfer.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-lg bg-brand-blue/10 px-4 py-2 text-xs font-medium text-brand-blue"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/contact" className="enquire-button bg-brand-blue text-white hover:bg-brand-blue/80">
            Enquire about this transfer
          </Link>
          <Link href="/transfers" className="enquire-button border border-border bg-white text-primary hover:bg-muted">
            Browse all transfers
          </Link>
        </div>
      </article>
    </div>
  );
}
