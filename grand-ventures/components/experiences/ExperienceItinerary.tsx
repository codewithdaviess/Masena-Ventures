export type ItineraryItem = {
  title: string;
  description: string;
};

type ExperienceItineraryProps = {
  items: ItineraryItem[];
};

export default function ExperienceItinerary({ items }: ExperienceItineraryProps) {
  return (
    <section>
      <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground">
        {items.map((item) => (
          <li key={item.title}>
            <span className="font-medium text-foreground">{item.title}:</span>{" "}
            {item.description}
          </li>
        ))}
      </ul>
    </section>
  );
}
