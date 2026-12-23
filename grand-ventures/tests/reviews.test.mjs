import assert from "node:assert/strict";
import test from "node:test";
import { getReviews, submitReview } from "../lib/reviews-api.ts";
import { calculateAverageRating } from "../lib/reviews.ts";

const isValidActivity = (slug) => slug === "zambezi-white-water-rafting";

function request(body) {
  return new Request("http://localhost/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function createStore(overrides = {}) {
  const calls = { inserted: null, activity: null };
  return {
    calls,
    store: {
      async getApprovedReviews(activitySlug) {
        calls.activity = activitySlug;
        return { data: [], error: null };
      },
      async insertPendingReview(review) {
        calls.inserted = review;
        return { data: null, error: null };
      },
      ...overrides,
    },
  };
}

test("valid review submissions are trimmed and stored pending", async () => {
  const { store, calls } = createStore();
  const response = await submitReview(
    request({
      activity: "zambezi-white-water-rafting",
      name: "  Alex Morgan  ",
      rating: 5,
      review: "  An excellent trip.  ",
    }),
    store,
    isValidActivity,
  );

  assert.equal(response.status, 201);
  assert.equal(calls.inserted.author, "Alex Morgan");
  assert.equal(calls.inserted.content, "An excellent trip.");
  assert.equal(calls.inserted.status, "pending");
});

test("invalid ratings are rejected without inserting", async () => {
  const { store, calls } = createStore();
  const response = await submitReview(
    request({
      activity: "zambezi-white-water-rafting",
      name: "Alex",
      rating: 6,
      review: "A review.",
    }),
    store,
    isValidActivity,
  );

  assert.equal(response.status, 400);
  assert.equal(calls.inserted, null);
});

test("unknown activities are rejected", async () => {
  const { store, calls } = createStore();
  const response = await submitReview(
    request({
      activity: "unknown-activity",
      name: "Alex",
      rating: 5,
      review: "A review.",
    }),
    store,
    isValidActivity,
  );

  assert.equal(response.status, 400);
  assert.equal(calls.inserted, null);
});

test("missing review tables return an empty unavailable list", async () => {
  const { store } = createStore({
    async getApprovedReviews() {
      return { data: null, error: { code: "PGRST205" } };
    },
  });
  const response = await getReviews(
    new Request(
      "http://localhost/api/reviews?activity=zambezi-white-water-rafting",
    ),
    store,
    isValidActivity,
  );

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { available: false, reviews: [] });
});

test("retrieval validates activity and excludes pending review data", async () => {
  const approvedReview = {
    author: "Alex",
    rating: 4,
    content: "A great experience.",
    status: "approved",
  };
  const pendingReview = {
    author: "Pat",
    rating: 1,
    content: "Awaiting moderation.",
    status: "pending",
  };
  const { store, calls } = createStore({
    async getApprovedReviews(activitySlug) {
      calls.activity = activitySlug;
      return { data: [approvedReview, pendingReview], error: null };
    },
  });
  const response = await getReviews(
    new Request(
      "http://localhost/api/reviews?activity=zambezi-white-water-rafting",
    ),
    store,
    isValidActivity,
  );

  assert.equal(response.status, 200);
  assert.equal(calls.activity, "zambezi-white-water-rafting");
  assert.deepEqual(await response.json(), {
    available: true,
    reviews: [{ author: "Alex", rating: 4, content: "A great experience." }],
  });
});

test("average rating is calculated from approved reviews", () => {
  assert.equal(calculateAverageRating([{ rating: 3 }, { rating: 5 }]), 4);
  assert.equal(calculateAverageRating([]), null);
});
