export type PublicReview = {
  author: string;
  rating: number;
  content: string;
};

export type StoredReview = PublicReview & {
  status: "pending" | "approved" | "rejected";
};

export type PendingReview = PublicReview & {
  activity_slug: string;
  status: "pending";
};

export type ReviewStoreError = {
  code: string | null;
};

export type ReviewStoreResult<T> = {
  data: T | null;
  error: ReviewStoreError | null;
};

export interface ReviewStore {
  getApprovedReviews(
    activitySlug: string,
  ): Promise<ReviewStoreResult<StoredReview[]>>;
  insertPendingReview(
    review: PendingReview,
  ): Promise<ReviewStoreResult<null>>;
}

export function isPublicReview(value: unknown): value is PublicReview {
  if (!value || typeof value !== "object") {
    return false;
  }

  const review = value as Record<string, unknown>;
  return (
    typeof review.author === "string" &&
    typeof review.content === "string" &&
    typeof review.rating === "number" &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5
  );
}

export function calculateAverageRating(
  reviews: Pick<PublicReview, "rating">[],
) {
  if (reviews.length === 0) {
    return null;
  }

  return (
    reviews.reduce((total, review) => total + review.rating, 0) /
    reviews.length
  );
}

export function isMissingReviewsTable(error: ReviewStoreError | null) {
  return error?.code === "42P01" || error?.code === "PGRST205";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function characterCount(value: string) {
  return Array.from(value).length;
}

export type ReviewInputResult =
  | { value: PendingReview; error: null }
  | { value: null; error: string };

export function validateReviewInput(
  input: unknown,
  isValidActivity: (slug: string) => boolean,
): ReviewInputResult {
  if (!isRecord(input)) {
    return { value: null, error: "Enter your review details and try again." };
  }

  const activity =
    typeof input.activity === "string" ? input.activity.trim() : "";
  const author = typeof input.name === "string" ? input.name.trim() : "";
  const content =
    typeof input.review === "string" ? input.review.trim() : "";

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(activity) || !isValidActivity(activity)) {
    return { value: null, error: "Select a valid experience." };
  }
  if (!author) {
    return { value: null, error: "Enter your name." };
  }
  if (characterCount(author) > 100) {
    return { value: null, error: "Your name must be 100 characters or fewer." };
  }
  if (
    typeof input.rating !== "number" ||
    !Number.isInteger(input.rating) ||
    input.rating < 1 ||
    input.rating > 5
  ) {
    return { value: null, error: "Choose a rating from 1 to 5." };
  }
  if (!content) {
    return { value: null, error: "Write a review before submitting." };
  }
  if (characterCount(content) > 2000) {
    return { value: null, error: "Your review must be 2,000 characters or fewer." };
  }

  return {
    value: {
      activity_slug: activity,
      author,
      rating: input.rating,
      content,
      status: "pending",
    },
    error: null,
  };
}
