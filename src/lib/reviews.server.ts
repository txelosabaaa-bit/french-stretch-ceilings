import type { Review } from "./reviews.types";

// Reviews are not persisted (Supabase removed). Return an empty list so the page renders.
export function invalidateReviewsCache() {
  // no-op
}

export async function loadReviews(): Promise<Review[]> {
  return [];
}
