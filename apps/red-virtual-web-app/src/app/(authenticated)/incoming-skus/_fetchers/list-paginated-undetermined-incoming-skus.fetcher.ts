import { IncomingSkuStatus } from 'domain-clean/enums'
import { listPaginatedIncomingSkusUseCase } from 'domain-clean/incoming-sku/use-cases/list-paginated.use-case'

export const listPaginatedIncomingSkusFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: IncomingSkuStatus
}) => {
  try {
    const result = await listPaginatedIncomingSkusUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
      },
      includeRelations: {
        offeror: true,
      },
    })

    return result
  } catch {
    return {
      incomingSkus: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
