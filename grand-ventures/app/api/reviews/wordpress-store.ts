import "server-only";

import type { PendingReview, ReviewStore, StoredReview } from "@/lib/reviews";

type WordPressReview = {
  author?: unknown;
  rating?: unknown;
  content?: unknown;
  status?: unknown;
};

function getWordPressConfig() {
  const baseUrl = process.env.WORDPRESS_URL?.trim().replace(/\/$/, "");
  const username = process.env.WORDPRESS_USERNAME?.trim();
  const applicationPassword = process.env.WORDPRESS_APPLICATION_PASSWORD?.trim();

  if (!baseUrl || !username || !applicationPassword) {
    return null;
  }

  try {
    const parsedUrl = new URL(baseUrl);
    if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  return { baseUrl, username, applicationPassword };
}

function authorizationHeader(username: string, applicationPassword: string) {
  return `Basic ${Buffer.from(`${username}:${applicationPassword}`).toString("base64")}`;
}

function toStoredReview(value: WordPressReview): StoredReview | null {
  if (
    typeof value.author !== "string" ||
    typeof value.content !== "string" ||
    typeof value.rating !== "number" ||
    !Number.isInteger(value.rating) ||
    value.rating < 1 ||
    value.rating > 5 ||
    (value.status !== "pending" &&
      value.status !== "approved" &&
      value.status !== "rejected")
  ) {
    return null;
  }

  return {
    author: value.author,
    rating: value.rating,
    content: value.content,
    status: value.status,
  };
}

export function createWordPressReviewStore(): ReviewStore | null {
  const config = getWordPressConfig();
  if (!config) {
    return null;
  }

  const auth = authorizationHeader(config.username, config.applicationPassword);

  return {
    async getApprovedReviews(activitySlug) {
      try {
        const response = await fetch(
          `${config.baseUrl}/wp-json/masena/v1/reviews?activity=${encodeURIComponent(activitySlug)}&status=approved`,
          { headers: { Authorization: auth }, next: { revalidate: 60 } },
        );
        if (!response.ok) {
          return { data: null, error: { code: String(response.status) } };
        }

        const payload: unknown = await response.json();
        if (!Array.isArray(payload)) {
          return { data: null, error: { code: "INVALID_RESPONSE" } };
        }

        return {
          data: payload
            .map((review) =>
              review && typeof review === "object"
                ? toStoredReview(review as WordPressReview)
                : null,
            )
            .filter((review): review is StoredReview => review !== null),
          error: null,
        };
      } catch {
        return { data: null, error: { code: "WORDPRESS_UNAVAILABLE" } };
      }
    },
    async insertPendingReview(review: PendingReview) {
      try {
        const response = await fetch(`${config.baseUrl}/wp-json/masena/v1/reviews`, {
          method: "POST",
          headers: {
            Authorization: auth,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(review),
        });

        return {
          data: response.ok ? null : null,
          error: response.ok ? null : { code: String(response.status) },
        };
      } catch {
        return { data: null, error: { code: "WORDPRESS_UNAVAILABLE" } };
      }
    },
  };
}
