import ExperienceSectionHeading from "./ExperienceSectionHeading";

type ExperienceHighlightsProps = {
  highlights: string[];
  showHeading?: boolean;
};

export default function ExperienceHighlights({
  highlights,
  showHeading = true,
}: ExperienceHighlightsProps) {
  return (
    <section>
      {showHeading && <ExperienceSectionHeading>Highlights</ExperienceSectionHeading>}
      <ul className="mt-3 list-disc space-y-3 pl-5 text-sm font-normal leading-6 text-muted-foreground">
        {highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </section>
  );
}
