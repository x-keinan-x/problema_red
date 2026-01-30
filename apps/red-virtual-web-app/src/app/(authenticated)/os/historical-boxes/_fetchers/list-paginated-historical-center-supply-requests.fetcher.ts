import { listPaginatedCenterSupplyRequestsUseCase } from 'domain-clean/center-supply-request/use-cases/list-paginated.use-case'
import { CenterSupplyRequestStatus } from 'domain-clean/enums'

export const listPaginatedHistoricalCenterSupplyRequestsFetcher = async (params: {
  page: number
  pageSize: number
  from?: string
  until?: string
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        status: CenterSupplyRequestStatus.PICKED_UP,
        from: params.from,
        until: params.until,
      },
    }

    const result = await listPaginatedCenterSupplyRequestsUseCase(payload)

    return result
  } catch {
    return {
      centerSupplyRequests: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
