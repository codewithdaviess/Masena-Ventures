import ExperienceSectionHeading from "./ExperienceSectionHeading";

type ExperienceIncludedProps = {
  items: string[];
  showHeading?: boolean;
};

export default function ExperienceIncluded({
  items,
  showHeading = true,
}: ExperienceIncludedProps) {
  return (
    <section>
      {showHeading && <ExperienceSectionHeading>What is included</ExperienceSectionHeading>}
      <ul className="mt-5 space-y-3 text-sm font-normal text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3"><span className="text-brand-blue">✓</span>{item}</li>
        ))}
      </ul>
    </section>
  );
}
