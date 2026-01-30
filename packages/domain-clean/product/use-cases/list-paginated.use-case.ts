import { ProductRepository } from 'database/repositories'
import { Priority, DistributionChannel, FamilyType, AgeSegment } from 'domain-clean/enums'

export const listPaginatedProductsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    name?: string
    familyId?: string | string[]
    priority?: Priority | Priority[]
    channels?: DistributionChannel[]
    familyType?: FamilyType
    isUnit?: boolean
    applyBasket?: boolean
    ageSegments?: AgeSegment[]
    isActive?: boolean
  }
}) => {
  const productRepository = new ProductRepository()

  const { products, totalCount } = await productRepository.listPaginated({
    ...params,
    includeRelations: {
      family: true,
      descriptions: true,
      foodCategoryMealTypeTupleToProducts: true,
      internalSkus: true,
    },
  })

  return { products, pagination: { currentPage: params.page, totalCount } }
}
