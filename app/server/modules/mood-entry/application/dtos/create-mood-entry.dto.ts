import { z } from "zod";
import { MOOD_VALUES } from "@/app/server/modules/mood-entry/domain/mood.value";

export const createMoodEntrySchema = z.object({
  userId: z.uuid(),
  mood: z.enum(MOOD_VALUES),
  note: z.string().max(500).optional(),
});

export type CreateMoodEntryDTO = z.infer<typeof createMoodEntrySchema>;
