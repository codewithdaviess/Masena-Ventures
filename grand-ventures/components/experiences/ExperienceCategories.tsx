import ExperienceCategoryCard from "./ExperienceCategoryCard";
import { experienceCategories } from "@/app/experiences/experience-categories";

const categoryColumnSpans = [2, 2, 1, 2, 1, 2, 2];

export default function ExperienceCategories() {
  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
      <header className="mb-10 text-left">
        <h2 className="text-lg font-bold text-foreground sm:text-2xl">
          Experience Categories
        </h2>
        <p className="mt-3 text-sm font-semibold text-secondary">
          Find your next unforgettable experience.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-4">
        {experienceCategories.map((category, index) => (
          <div
            key={category.slug}
            className={
              categoryColumnSpans[index] === 2
                ? "md:col-span-2"
                : "md:col-span-1"
            }
          >
            <ExperienceCategoryCard
              slug={category.slug}
              name={category.name}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
