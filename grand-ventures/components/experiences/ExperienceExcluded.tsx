import ExperienceSectionHeading from "./ExperienceSectionHeading";

type ExperienceExcludedProps = {
  items: string[];
  showHeading?: boolean;
};

export default function ExperienceExcluded({
  items,
  showHeading = true,
}: ExperienceExcludedProps) {
  return (
    <section>
      {showHeading && <ExperienceSectionHeading>What is excluded</ExperienceSectionHeading>}
      <ul className="mt-5 space-y-3 text-sm font-normal text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3"><span>—</span>{item}</li>
        ))}
      </ul>
    </section>
  );
}
