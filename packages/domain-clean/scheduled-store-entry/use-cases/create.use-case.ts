import { ScheduledStoreEntryRepository } from 'database/repositories'
import { ScheduledStoreEntryInput } from 'database/schema'

export type CreateScheduledStoreEntryParams = ScheduledStoreEntryInput

export const createScheduledStoreEntryUseCase = async (params: CreateScheduledStoreEntryParams) => {
  const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

  const scheduledStoreEntry = await scheduledStoreEntryRepository.create(params)

  return scheduledStoreEntry
}
