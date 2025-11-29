export const MOOD_VALUES = [
  "happy",
  "excited",
  "neutral",
  "anxious",
  "sad",
] as const;

export type MoodType = (typeof MOOD_VALUES)[number];
