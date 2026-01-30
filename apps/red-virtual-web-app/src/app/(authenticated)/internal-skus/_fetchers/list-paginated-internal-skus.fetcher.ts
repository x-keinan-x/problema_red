import { InternalSku } from 'domain-clean/internal-sku/internal-sku.entity'
import { listPaginatedInternalSkusUseCase } from 'domain-clean/internal-sku/use-cases/list-paginated.use-case'

export const listPaginatedInternalSkusFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
}): Promise<{
  internalSkus: InternalSku[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const internalSkuResult = await listPaginatedInternalSkusUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
      },
      includeRelations: {
        internalSkuDetail: true,
        product: true,
      },
    })

    return {
      internalSkus: internalSkuResult.internalSkus,
      pagination: internalSkuResult.pagination,
    }
  } catch {
    return {
      internalSkus: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
