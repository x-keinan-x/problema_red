import { ScheduledStoreEntryRepository } from 'database/repositories'

export type SoftDeleteScheduledStoreEntryParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteScheduledStoreEntryUseCase = async (params: SoftDeleteScheduledStoreEntryParams) => {
  const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

  const result = await scheduledStoreEntryRepository.softDelete(params.id, {
    deletedBy: params.deletedBy,
    deletedReason: params.deletedReason,
  })

  return result
}
