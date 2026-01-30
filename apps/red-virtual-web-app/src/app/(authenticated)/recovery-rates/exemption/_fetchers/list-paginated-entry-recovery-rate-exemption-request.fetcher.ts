import { EntryRecoveryRateExemptionRequest } from 'domain-clean/entry-recovery-rate-exemption-request/entry-recovery-rate-exemption-request.entity'
import {
  listPaginatedEntryRecoveryRateExemptionRequestUseCase
} from 'domain-clean/entry-recovery-rate-exemption-request/use-cases/list-paginated-entry-recovery-rate-exemption-request.use-case'

export const listPaginatedEntryRecoveryRateExemptionRequestFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}): Promise<{
  entryRecoveryRateExemptionRequests: EntryRecoveryRateExemptionRequest[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const entryRecoveryRateExemptionRequestResult = await listPaginatedEntryRecoveryRateExemptionRequestUseCase(params)

    return entryRecoveryRateExemptionRequestResult
  } catch {
    return {
      entryRecoveryRateExemptionRequests: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
