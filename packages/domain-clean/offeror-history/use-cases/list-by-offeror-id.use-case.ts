import { OfferorHistoryRepository } from 'database/repositories'

export const listOfferorHistoryByOfferorIdUseCase = async (params: {
  offerorId: string
  page: number
  pageSize: number
  includeRelations?: {
    offeror?: boolean
    createdByUser?: boolean
  }
}) => {
  const offerorHistoryRepository = new OfferorHistoryRepository()
  const { historyRecords, totalCount } = await offerorHistoryRepository.listByOfferorId(params)

  return {
    historyRecords,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
