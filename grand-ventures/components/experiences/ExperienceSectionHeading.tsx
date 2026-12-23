import type { ReactNode } from "react";

type ExperienceSectionHeadingProps = {
  as?: "h2" | "span";
  children: ReactNode;
};

export default function ExperienceSectionHeading({
  as = "h2",
  children,
}: ExperienceSectionHeadingProps) {
  const className = "font-serif text-md font-medium text-foreground";

  if (as === "span") {
    return <span className={className}>{children}</span>;
  }

  return <h2 className={className}>{children}</h2>;
}
