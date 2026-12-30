import type { ReactNode } from "react";
import Image from "next/image";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

type RouteHeaderProps = {
  title: string;
  backgroundImage?: string;
  subtitle?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  breadcrumbContent?: ReactNode;
};

export default function RouteHeader({
  title,
  backgroundImage = "/images/home/home-bg.webp",
  subtitle,
  description,
  breadcrumbs,
  breadcrumbContent,
}: RouteHeaderProps) {
  const breadcrumbItems = breadcrumbs ?? [
    { label: "Home", href: "/" },
    { label: title },
  ];

  return (
    <>
      <section
        className="relative flex min-h-140 items-center justify-center"
      >
        <Image
          src={backgroundImage}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          preload
          fetchPriority="high"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/40"
        />
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 text-center">
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <h2 className="mt-4 text-2xl font-medium leading-tight text-white sm:text-xl">
              {subtitle}
            </h2>
          )}
          {description && (
            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-white/90 sm:text-base">
              {description}
            </p>
          )}
        </div>
      </section>
      <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-9 lg:px-12">
        {breadcrumbContent ?? <Breadcrumbs items={breadcrumbItems} />}
      </div>
    </>
  );
}
