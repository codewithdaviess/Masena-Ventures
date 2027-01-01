import { experiences } from "@/data/experiences";
import { getReviews, submitReview } from "@/lib/reviews-api";
import { createSupabaseReviewStore } from "./store";
import { createWordPressReviewStore } from "./wordpress-store";

function isValidActivity(slug: string) {
  return experiences.some((experience) => experience.slug === slug);
}

export async function GET(request: Request) {
  return getReviews(
    request,
    createWordPressReviewStore() ?? createSupabaseReviewStore(),
    isValidActivity,
  );
}

export async function POST(request: Request) {
  return submitReview(
    request,
    createWordPressReviewStore() ?? createSupabaseReviewStore(),
    isValidActivity,
  );
}
