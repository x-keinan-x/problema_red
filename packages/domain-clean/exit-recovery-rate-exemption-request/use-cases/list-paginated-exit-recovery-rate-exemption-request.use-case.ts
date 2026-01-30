import { ExitRecoveryRateExemptionRequestRepository } from 'database/repositories'

export const listPaginatedExitRecoveryRateExemptionRequestUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}) => {
  const exitRecoveryRateExemptionRequestRepository = new ExitRecoveryRateExemptionRequestRepository()

  const { exitRecoveryRateExemptionRequests, totalCount } =
    await exitRecoveryRateExemptionRequestRepository.listPaginated({
      ...params,
      includeRelations: { createdByUser: true, exitDispatchGuide: true },
    })

  return { exitRecoveryRateExemptionRequests, pagination: { currentPage: params.page, totalCount } }
}
