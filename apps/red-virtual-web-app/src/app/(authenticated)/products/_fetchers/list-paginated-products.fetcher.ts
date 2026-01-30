import { Priority, DistributionChannel, FamilyType, AgeSegment } from 'domain-clean/enums'
import { Product as ProductEntity } from 'domain-clean/product/product.entity'
import { listPaginatedProductsUseCase } from 'domain-clean/product/use-cases/list-paginated.use-case'

export const listPaginatedProductsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  familyId?: string | string[]
  priority?: Priority | Priority[]
  channel?: DistributionChannel[]
  familyType?: FamilyType
  isUnit?: boolean
  applyBasket?: boolean
  ageSegments?: AgeSegment[]
  isActive?: boolean
}): Promise<{
  products: ProductEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const payload = {
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        name: params.search,
        familyId: params.familyId,
        priority: params.priority,
        channels: params.channel,
        familyType: params.familyType,
        isUnit: params.isUnit,
        applyBasket: params.applyBasket,
        ageSegments: params.ageSegments,
        isActive: params.isActive,
      },
    }

    const productsResult = await listPaginatedProductsUseCase(payload)

    return productsResult
  } catch {
    return {
      products: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
