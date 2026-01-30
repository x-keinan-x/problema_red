import { ExitRecoveryRateExemptionRequest } from 'domain-clean/exit-recovery-rate-exemption-request/exit-recovery-rate-exemption-request.entity'
import {
  listPaginatedExitRecoveryRateExemptionRequestUseCase
} from 'domain-clean/exit-recovery-rate-exemption-request/use-cases/list-paginated-exit-recovery-rate-exemption-request.use-case'

export const listPaginatedExitRecoveryRateExemptionRequestFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}): Promise<{
  exitRecoveryRateExemptionRequests: ExitRecoveryRateExemptionRequest[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const exitRecoveryRateExemptionRequestResult = await listPaginatedExitRecoveryRateExemptionRequestUseCase(params)

    return exitRecoveryRateExemptionRequestResult
  } catch {
    return {
      exitRecoveryRateExemptionRequests: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
