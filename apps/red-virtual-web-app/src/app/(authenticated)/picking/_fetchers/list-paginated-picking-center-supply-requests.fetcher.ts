import { listPaginatedCenterSupplyRequestsUseCase } from 'domain-clean/center-supply-request/use-cases/list-paginated.use-case'
import { CenterSupplyRequestStatus } from 'domain-clean/enums'

export const listPaginatedPickingCenterSupplyRequestsFetcher = async (params: {
  page: number
  pageSize: number
  withdrawalDate?: string
  searchTerm?: string
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        withdrawalDate: params.withdrawalDate ?? new Date().toISOString(),
        status: CenterSupplyRequestStatus.ACCEPTED,
        searchTerm: params.searchTerm,
      },
      includeRelations: {
        centerOffer: true,
      },
    }

    const result = await listPaginatedCenterSupplyRequestsUseCase(payload)

    return result
  } catch {
    return {
      centerSupplyRequests: [],
      centers: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
