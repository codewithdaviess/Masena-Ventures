import ExperienceGrid from "./ExperienceGrid";
import type { ExperienceCardData } from "./ExperienceCard";

type ExperienceRelatedProps = {
  experiences: ExperienceCardData[];
};

export default function ExperienceRelated({ experiences }: ExperienceRelatedProps) {
  return (
    <section>
      <h2 className="text-3xl font-bold text-foreground">Other experiences</h2>
      <div className="mt-6">
        <ExperienceGrid experiences={experiences} />
      </div>
    </section>
  );
}
