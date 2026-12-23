type ExperienceEnquiryProps = {
  minimumPassengers: number;
};

export default function ExperienceEnquiry({
  minimumPassengers,
}: ExperienceEnquiryProps) {
  return (
    <form className="grid gap-4 rounded-xs border border-border bg-white p-5 shadow-xl sm:p-6">
      <div>
        <h2 className="text-md font-medium text-foreground">
          Enquire about this experience
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Share your details and preferred travel date.
        </p>
      </div>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Full name
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="e.g. Alex Morgan"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Number of people
          <input
            type="number"
            name="people"
            min={minimumPassengers}
            placeholder={`At least ${minimumPassengers}`}
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
        <label className="grid gap-2 text-sm font-regular text-foreground">
          Travel date
          <input
            type="date"
            name="travelDate"
            required
            className="min-h-11 rounded-xs border border-border bg-white px-3 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          />
        </label>
      </div>
      <div>
        <button
          type="submit"
          disabled
          className="min-h-11 cursor-not-allowed rounded-xs bg-brand-blue px-5 py-3 text-md font-medium text-white opacity-60"
        >
          Enquire
        </button>
      </div>
    </form>
  );
}
