import ExperienceSectionHeading from "./ExperienceSectionHeading";

export type ExperienceFAQ = {
  question: string;
  answer: string;
};

type ExperienceFAQsProps = {
  faqs: ExperienceFAQ[];
  showHeading?: boolean;
};

export default function ExperienceFAQs({
  faqs,
  showHeading = true,
}: ExperienceFAQsProps) {
  return (
    <section>
      {showHeading && <ExperienceSectionHeading>Frequently asked questions</ExperienceSectionHeading>}
      <div className="mt-5 space-y-5">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="font-medium text-foreground">{faq.question}</h3>
            <p className="mt-2 text-sm font-normal leading-6 text-muted-foreground">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
