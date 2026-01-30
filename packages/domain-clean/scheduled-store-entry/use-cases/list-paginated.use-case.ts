import { ScheduledStoreEntryRepository } from 'database/repositories'

export const listPaginatedScheduledStoreEntriesUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    offerorStoreId?: string
  }
}) => {
  const scheduledStoreEntryRepository = new ScheduledStoreEntryRepository()

  const { scheduledStoreEntries, totalCount } = await scheduledStoreEntryRepository.listPaginated(params)

  return {
    scheduledStoreEntries,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
