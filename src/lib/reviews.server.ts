import type { Review } from "./reviews.types";

// In-memory cache so repeated page views don't hit the database on every request.
const TTL_MS = 15 * 60 * 1000;
let cache: { data: Review[]; at: number } | null = null;

export function invalidateReviewsCache() {
  cache = null;
}

export async function loadReviews(): Promise<Review[]> {
  if (cache && Date.now() - cache.at < TTL_MS) return cache.data;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select(
      "id, name, project, comment, quality, timeliness, cleanliness, price_quality, communication, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    console.error("Failed to load reviews:", error);
    if (cache) return cache.data;
    throw new Error("Failed to load reviews");
  }

  const rows = (data ?? []) as Review[];
  cache = { data: rows, at: Date.now() };
  return rows;
}
