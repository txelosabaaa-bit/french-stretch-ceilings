export const CRITERIA_KEYS = [
  "quality",
  "timeliness",
  "cleanliness",
  "price_quality",
  "communication",
] as const;

export type CriterionKey = (typeof CRITERIA_KEYS)[number];

export type Review = {
  id: string;
  name: string;
  project: string | null;
  comment: string | null;
  quality: number;
  timeliness: number;
  cleanliness: number;
  price_quality: number;
  communication: number;
  created_at: string;
};
