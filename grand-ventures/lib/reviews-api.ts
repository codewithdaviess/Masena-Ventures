import {
  isMissingReviewsTable,
  validateReviewInput,
  type ReviewStore,
} from "./reviews";

type ActivityValidator = (slug: string) => boolean;

function unavailableReviewsResponse() {
  return Response.json({ available: false, reviews: [] });
}

export async function getReviews(
  request: Request,
  store: ReviewStore | null,
  isValidActivity: ActivityValidator,
) {
  const activity = new URL(request.url).searchParams.get("activity")?.trim();

  if (
    !activity ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(activity) ||
    !isValidActivity(activity)
  ) {
    return Response.json(
      { available: false, message: "Select a valid experience.", reviews: [] },
      { status: 400 },
    );
  }

  if (!store) {
    return unavailableReviewsResponse();
  }

  try {
    const result = await store.getApprovedReviews(activity);
    if (isMissingReviewsTable(result.error)) {
      return unavailableReviewsResponse();
    }
    if (result.error || !result.data) {
      return Response.json(
        {
          available: false,
          message: "Reviews are temporarily unavailable.",
          reviews: [],
        },
        { status: 503 },
      );
    }

    const reviews = result.data
      .filter((review) => review.status === "approved")
      .map(({ author, rating, content }) => ({ author, rating, content }));

    return Response.json({ available: true, reviews });
  } catch {
    return Response.json(
      {
        available: false,
        message: "Reviews are temporarily unavailable.",
        reviews: [],
      },
      { status: 503 },
    );
  }
}

export async function submitReview(
  request: Request,
  store: ReviewStore | null,
  isValidActivity: ActivityValidator,
) {
  let input: unknown;
  try {
    const body = await request.text();
    if (body.length > 10_000) {
      return Response.json(
        { success: false, message: "The submitted review is too large." },
        { status: 413 },
      );
    }
    input = JSON.parse(body);
  } catch {
    return Response.json(
      { success: false, message: "Enter valid review details and try again." },
      { status: 400 },
    );
  }

  const validation = validateReviewInput(input, isValidActivity);
  if (!validation.value) {
    return Response.json(
      { success: false, message: validation.error },
      { status: 400 },
    );
  }
  if (!store) {
    return Response.json(
      {
        success: false,
        message: "Review submissions are temporarily unavailable.",
      },
      { status: 503 },
    );
  }

  try {
    const result = await store.insertPendingReview(validation.value);
    if (isMissingReviewsTable(result.error)) {
      return Response.json(
        {
          success: false,
          message: "Review submissions are temporarily unavailable.",
        },
        { status: 503 },
      );
    }
    if (result.error) {
      return Response.json(
        {
          success: false,
          message: "We could not submit your review. Please try again.",
        },
        { status: 500 },
      );
    }

    return Response.json(
      {
        success: true,
        message:
          "Thank you. Your review has been submitted and is awaiting approval.",
      },
      { status: 201 },
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "We could not submit your review. Please try again.",
      },
      { status: 500 },
    );
  }
}
