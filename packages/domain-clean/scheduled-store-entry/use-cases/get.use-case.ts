import { ScheduledStoreEntryRepository } from 'database/repositories'

export const getScheduledStoreEntryUseCase = async (id: string) => {
  const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

  const scheduledStoreEntry = await scheduledStoreEntryRepository.getById(id)

  return scheduledStoreEntry
}
