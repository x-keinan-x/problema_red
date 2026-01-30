import { InternalSkuDetailWithProductAndFamily } from 'database/repositories'
import { listPaginatedInternalSkuWithProductAndFamilyUseCase } from 'domain-clean/internal-sku/use-cases'

export const listPaginatedInternalSkuWithProductFamilyFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}): Promise<{
  internalSkuWithRelations: InternalSkuDetailWithProductAndFamily[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const internalSkuResult = await listPaginatedInternalSkuWithProductAndFamilyUseCase(params)

    return internalSkuResult
  } catch {
    return {
      internalSkuWithRelations: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
