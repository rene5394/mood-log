import { prisma } from "@/app/server/db/prisma";
import { MoodEntryRepository } from "@/app/server/modules/mood-entry/domain/mood-entry.repository";
import { MoodEntry } from "@/app/server/modules/mood-entry/domain/mood-entry.entity";
import { CreateMoodEntryDTO } from "@/app/server/modules/mood-entry/application/dtos/create-mood-entry.dto";
import { MoodEntryFilter } from "@/app/server/modules/mood-entry/domain/mood-entry.filter";

export class MoodEntryPrismaRepository implements MoodEntryRepository {
  async create(data: CreateMoodEntryDTO): Promise<MoodEntry> {
    return await prisma.moodEntry.create({ data });
  }

  async getByDate(filter: MoodEntryFilter): Promise<MoodEntry[]> {
    return await prisma.moodEntry.findMany({
      where: {
        createdAt: filter.date,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }
}
