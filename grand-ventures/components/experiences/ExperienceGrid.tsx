"use client";

import { useState } from "react";
import ExperienceCard, {
  type ExperienceCardData,
} from "@/components/experiences/ExperienceCard";
import { paginateItems } from "@/lib/experience-pagination";

type ExperienceGridProps = {
  experiences: ExperienceCardData[];
  breadcrumbCategory?: string;
};

export default function ExperienceGrid({
  experiences,
  breadcrumbCategory,
}: ExperienceGridProps) {
  const [page, setPage] = useState(1);
  const pagination = paginateItems(experiences, page);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pagination.items.map((experience) => (
          <ExperienceCard
            key={experience.slug}
            experience={experience}
            breadcrumbCategory={breadcrumbCategory}
          />
        ))}
      </div>
      {pagination.totalPages > 1 && (
        <nav
          aria-label="Experience pages"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          <button
            type="button"
            onClick={() => setPage(pagination.currentPage - 1)}
            disabled={pagination.currentPage === 1}
            className="min-h-10 rounded-xs border border-border px-3 text-sm text-foreground transition-colors hover:border-brand-blue hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>
          {Array.from({ length: pagination.totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isCurrentPage = pageNumber === pagination.currentPage;

            return (
              <button
                key={pageNumber}
                type="button"
                aria-current={isCurrentPage ? "page" : undefined}
                aria-label={`Page ${pageNumber}`}
                onClick={() => setPage(pageNumber)}
                className={`min-h-10 min-w-10 rounded-xs border px-3 text-sm transition-colors ${
                  isCurrentPage
                    ? "border-brand-blue bg-brand-blue text-white"
                    : "border-border text-foreground hover:border-brand-blue hover:text-brand-blue"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setPage(pagination.currentPage + 1)}
            disabled={pagination.currentPage === pagination.totalPages}
            className="min-h-10 rounded-xs border border-border px-3 text-sm text-foreground transition-colors hover:border-brand-blue hover:text-brand-blue disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
          </button>
          <span className="sr-only" aria-live="polite">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
        </nav>
      )}
    </>
  );
}
