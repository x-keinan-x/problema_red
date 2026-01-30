import { ScheduledStoreEntryRepository } from 'database/repositories'
import { LoadType, StorageType } from 'domain-clean/enums'

export type UpdateScheduledStoreEntryParams = {
  id: string
  offerorStoreId?: string
  loadType?: LoadType | null
  storageType?: StorageType
  notes?: string | null
  scheduledDate?: string
  scheduledTime?: string
}

export const updateScheduledStoreEntryUseCase = async (params: UpdateScheduledStoreEntryParams) => {
  const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

  const scheduledStoreEntry = await scheduledStoreEntryRepository.update(params)

  return scheduledStoreEntry
}
