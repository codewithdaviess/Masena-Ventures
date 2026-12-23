export type ExperienceSummaryProps = {
  duration: string;
  location: string;
  price: string;
  experienceType: string;
};

export default function ExperienceSummary({
  duration,
  location,
  price,
  experienceType,
}: ExperienceSummaryProps) {
  const facts = [
    ["Duration", duration],
    ["Location", location],
    ["From", price],
    ["Experience type", experienceType],
  ];

  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
      {facts.map(([label, value]) => (
        <div key={label} className="bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">{label}</p>
          <p className="mt-2 font-semibold text-foreground">{value}</p>
        </div>
      ))}
    </section>
  );
}
