import { ProductRepository } from 'database/repositories'
import { Priority, DistributionChannel, FamilyType, AgeSegment } from 'domain-clean/enums'

export const listProductsUseCase = async (params: {
  limit?: number
  offset?: number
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

  const products = await productRepository.list({
    ...params,
    includeRelations: {
      family: true,
    },
  })

  return products
}
