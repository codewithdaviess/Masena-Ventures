import ExperienceSectionHeading from "./ExperienceSectionHeading";

type ExperienceRequirementsProps = {
  items: string[];
  showHeading?: boolean;
};

export default function ExperienceRequirements({
  items,
  showHeading = true,
}: ExperienceRequirementsProps) {
  return (
    <section>
      {showHeading && <ExperienceSectionHeading>Requirements</ExperienceSectionHeading>}
      <ul className="mt-5 list-disc space-y-3 pl-5 text-sm font-normal leading-6 text-muted-foreground">
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
