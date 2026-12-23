import "server-only";

import { createClient } from "@supabase/supabase-js";
import type {
  PendingReview,
  ReviewStore,
  StoredReview,
} from "@/lib/reviews";

type ReviewRow = {
  id: string;
  activity_slug: string;
  author: string;
  rating: number;
  content: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

type Database = {
  public: {
    Tables: {
      reviews: {
        Row: ReviewRow;
        Insert: Omit<ReviewRow, "id" | "created_at"> &
          Partial<Pick<ReviewRow, "id" | "created_at">>;
        Update: Partial<ReviewRow>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export function createSupabaseReviewStore(): ReviewStore | null {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  try {
    const parsedUrl = new URL(supabaseUrl);
    if (parsedUrl.protocol !== "https:" && parsedUrl.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  const supabase = createClient<Database>(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });

  return {
    async getApprovedReviews(activitySlug) {
      const { data, error } = await supabase
        .from("reviews")
        .select("author,rating,content,status,created_at")
        .eq("activity_slug", activitySlug)
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      return {
        data: data?.map(
          (review): StoredReview => ({
            author: review.author,
            rating: review.rating,
            content: review.content,
            status: review.status,
          }),
        ) ?? null,
        error: error ? { code: error.code } : null,
      };
    },
    async insertPendingReview(review: PendingReview) {
      const { error } = await supabase.from("reviews").insert(review);

      return {
        data: null,
        error: error ? { code: error.code } : null,
      };
    },
  };
}
