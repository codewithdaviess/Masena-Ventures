import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ExperienceCategorySlug } from "@/app/experiences/experience-categories";
import { experienceCategoryImages } from "@/data/experience-media";

type ExperienceCategoryCardProps = {
  slug: ExperienceCategorySlug;
  name: string;
};

export default function ExperienceCategoryCard({
  slug,
  name,
}: ExperienceCategoryCardProps) {
  const backgroundImage =
    experienceCategoryImages[slug] ?? "/images/home/home-bg.webp";

  return (
    <Link
      href={`/experiences/category/${slug}`}
      className="group relative flex min-h-60 items-end justify-between gap-4 overflow-hidden rounded-xs p-6 shadow-xl text-white"
    >
      <Image
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        fill
        sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent transition-colors duration-300 group-hover:from-black/90"
      />
      <span className="relative z-10">
        <span className="block text-lg font-semibold">{name}</span>
        <span className="mt-2 block text-sm font-regular text-white/80">Browse {name}</span>
      </span>
      <span
        aria-hidden="true"
        className="relative z-10 ml-4 flex size-11 shrink-0 items-center justify-center rounded-full border border-white/70 bg-black/20 transition-colors group-hover:bg-white group-hover:text-brand-blue"
      >
        <ChevronRight
          size={22}
          className="transition-transform group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}
