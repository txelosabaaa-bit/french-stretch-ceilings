import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export { CRITERIA_KEYS } from "./reviews.types";
export type { CriterionKey, Review } from "./reviews.types";

const ReviewSchema = z.object({
  name: z.string().trim().min(1).max(80),
  project: z.string().trim().max(80).nullable().optional(),
  comment: z.string().trim().max(500).nullable().optional(),
  scores: z.object({
    quality: z.number().int().min(1).max(5),
    timeliness: z.number().int().min(1).max(5),
    cleanliness: z.number().int().min(1).max(5),
    price_quality: z.number().int().min(1).max(5),
    communication: z.number().int().min(1).max(5),
  }),
});

export const getReviews = createServerFn({ method: "GET" }).handler(async () => {
  const { loadReviews } = await import("./reviews.server");
  return await loadReviews();
});

export const submitReview = createServerFn({ method: "POST" })
  .validator((input: unknown) => ReviewSchema.parse(input))
  .handler(async ({ data }) => {
    const { invalidateReviewsCache } = await import("./reviews.server");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("reviews").insert({
      name: data.name,
      project: data.project || null,
      comment: data.comment || null,
      quality: data.scores.quality,
      timeliness: data.scores.timeliness,
      cleanliness: data.scores.cleanliness,
      price_quality: data.scores.price_quality,
      communication: data.scores.communication,
    });

    if (error) {
      console.error("Failed to submit review:", error);
      throw new Error("Failed to submit review");
    }

    invalidateReviewsCache();
    return { ok: true };
  });
