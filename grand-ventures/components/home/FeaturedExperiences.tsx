import ExperienceCard from "@/components/experiences/ExperienceCard";
import { publishedExperiences } from "@/data/experiences";

const featuredExperiences = publishedExperiences.filter(
  (experience) => experience.featured,
).slice(0, 6);

export default function FeaturedExperiences() {
  if (featuredExperiences.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
      <header className="mb-10 text-left">
        <h2 className="text-lg font-bold text-foreground sm:text-2xl">
          Featured Experiences
        </h2>
        <p className="mt-3 text-sm font-medium text-secondary">
          Discover unforgettable ways to explore.
        </p>
      </header>
      <div
        role="region"
        aria-label="Featured experiences"
        className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3"
      >
        {featuredExperiences.map((experience) => (
          <ExperienceCard key={experience.slug} experience={experience} />
        ))}
      </div>
    </section>
  );
}
