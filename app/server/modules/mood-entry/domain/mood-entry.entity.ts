import type { MoodType } from "@/app/server/modules/mood-entry/domain/mood.value";

export interface MoodEntry {
  id: string;
  userId: string;
  mood: MoodType;
  note?: string;
  createdAt: Date;
  updatedAt: Date;
}
