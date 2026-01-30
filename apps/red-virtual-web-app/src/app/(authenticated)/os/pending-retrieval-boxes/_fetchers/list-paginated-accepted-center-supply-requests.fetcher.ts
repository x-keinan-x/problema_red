import { listPaginatedCenterSupplyRequestsUseCase } from 'domain-clean/center-supply-request/use-cases/list-paginated.use-case'
import { CenterSupplyRequestStatus, CenterSupplyRequestType } from 'domain-clean/enums'

export const listPaginatedAcceptedCenterSupplyRequestsFetcher = async (params: {
  page: number
  pageSize: number
  types?: CenterSupplyRequestType[]
  centerIds?: string[]
}) => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        types: params.types,
        centerIds: params.centerIds,
        status: CenterSupplyRequestStatus.ACCEPTED,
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
