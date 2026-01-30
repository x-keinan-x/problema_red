import { EntryRecoveryRateExemptionRequestRepository } from 'database/repositories'

export const listPaginatedEntryRecoveryRateExemptionRequestUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}) => {
  const entryRecoveryRateExemptionRequestRepository = new EntryRecoveryRateExemptionRequestRepository()

  const { entryRecoveryRateExemptionRequests, totalCount } =
    await entryRecoveryRateExemptionRequestRepository.listPaginated({
      ...params,
      includeRelations: { createdByUser: true, entryDispatchGuide: true },
    })

  return { entryRecoveryRateExemptionRequests, pagination: { currentPage: params.page, totalCount } }
}
