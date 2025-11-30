import { MoodEntry } from "@/app/server/modules/mood-entry/domain/mood-entry.entity";
import { CreateMoodEntryDTO } from "@/app/server/modules/mood-entry/application/dtos/create-mood-entry.dto";
import { MoodEntryFilter } from "@/app/server/modules/mood-entry/domain/mood-entry.filter";

export interface MoodEntryRepository {
  create(createMoodDTO: CreateMoodEntryDTO): Promise<MoodEntry>;
  getByDate(moodEntryFilter: MoodEntryFilter): Promise<MoodEntry[]>;
}
