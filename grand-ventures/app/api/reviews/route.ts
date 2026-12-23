import { experiences } from "@/data/experiences";
import { getReviews, submitReview } from "@/lib/reviews-api";
import { createSupabaseReviewStore } from "./store";

function isValidActivity(slug: string) {
  return experiences.some((experience) => experience.slug === slug);
}

export async function GET(request: Request) {
  return getReviews(request, createSupabaseReviewStore(), isValidActivity);
}

export async function POST(request: Request) {
  return submitReview(request, createSupabaseReviewStore(), isValidActivity);
}
