import { formatExperiencePrice } from "@/lib/experience-format";

type ExperienceBookingProps = {
  title: string;
  price: string;
  description: string;
};

export default function ExperienceBooking({
  title,
  price,
  description,
}: ExperienceBookingProps) {
  return (
    <aside className="w-full rounded-xs">
      <h1 className="text-xl font-bold leading-tight text-foreground sm:text-2xl">
        {title}
      </h1>
      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground">
          From
        </p>
        <p className="mt-1 text-lg font-semibold text-primary">
          {formatExperiencePrice(price)}
        </p>
      </div>
      <section className="mt-6">
        <p className="text-sm leading-7 text-muted-foreground">
          {description}
        </p>
      </section>
    </aside>
  );
}
