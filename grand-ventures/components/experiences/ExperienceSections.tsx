import ExperienceExcluded from "./ExperienceExcluded";
import ExperienceHighlights from "./ExperienceHighlights";
import ExperienceIncluded from "./ExperienceIncluded";
import ExperienceRequirements from "./ExperienceRequirements";
import type { Experience } from "@/data/experiences";

type ExperienceSectionsProps = {
  experience: Experience;
};

export default function ExperienceSections({
  experience,
}: ExperienceSectionsProps) {
  const hasDetails =
    experience.highlights.length > 0 ||
    experience.included.length > 0 ||
    experience.excluded.length > 0 ||
    experience.requirements.length > 0;

  if (!hasDetails) {
    return null;
  }

  return (
    <section>
      <div className="border-b border-border">
        <div className="space-y-8 pb-5">
          {experience.highlights.length > 0 && (
            <ExperienceHighlights highlights={experience.highlights} />
          )}
          {experience.included.length > 0 && (
            <ExperienceIncluded items={experience.included} />
          )}
          {experience.excluded.length > 0 && (
            <ExperienceExcluded items={experience.excluded} />
          )}
          {experience.requirements.length > 0 && (
            <ExperienceRequirements items={experience.requirements} />
          )}
        </div>
      </div>
    </section>
  );
}
