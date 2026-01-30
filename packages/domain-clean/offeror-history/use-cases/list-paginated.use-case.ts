import { OfferorHistoryRepository } from 'database/repositories'
import { HistoryAction } from 'domain-clean/enums'

export const listPaginatedOfferorHistoryUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    offerorId?: string | string[]
    fieldChanged?: string | string[]
    action?: HistoryAction | HistoryAction[]
    createdBy?: string
  }
  includeRelations?: {
    offeror?: boolean
    createdByUser?: boolean
  }
}) => {
  const offerorHistoryRepository = new OfferorHistoryRepository()
  const { historyRecords, totalCount } = await offerorHistoryRepository.listPaginated(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
