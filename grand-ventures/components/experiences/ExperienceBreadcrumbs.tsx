"use client";

import { useSearchParams } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { experienceCategories } from "@/app/experiences/experience-categories";

type ExperienceBreadcrumbsProps = {
  title: string;
  categorySlug: string;
};

export default function ExperienceBreadcrumbs({
  title,
  categorySlug,
}: ExperienceBreadcrumbsProps) {
  const searchParams = useSearchParams();
  const category =
    searchParams.get("fromCategory") === categorySlug
      ? experienceCategories.find((item) => item.slug === categorySlug)
      : undefined;
  const items = [
    { label: "Home", href: "/" },
    { label: "Experiences", href: "/experiences" },
    ...(category
      ? [
          {
            label: category.name,
            href: `/experiences/category/${category.slug}`,
          },
        ]
      : []),
    { label: title },
  ];

  return <Breadcrumbs items={items} />;
}
