import { OfferorStoreStatus } from 'domain-clean/enums'
import { listPaginatedOfferorStoresUseCase } from 'domain-clean/offeror-store/use-cases/list-paginated.use-case'

export const listPaginatedOfferorStoresFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: OfferorStoreStatus[]
  offerorsList?: string[]
}) => {
  try {
    const result = await listPaginatedOfferorStoresUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
        offerorsList: params.offerorsList,
      },
      includeRelations: {
        offeror: true,
      },
    })

    return result
  } catch {
    return {
      offerorStores: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
