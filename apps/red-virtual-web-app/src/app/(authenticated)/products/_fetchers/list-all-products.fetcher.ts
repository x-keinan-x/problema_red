import { Priority, DistributionChannel } from 'domain-clean/enums'
import { Product as ProductEntity } from 'domain-clean/product/product.entity'
import { listProductsUseCase } from 'domain-clean/product/use-cases/list.use-case'

export const listAllProductsFetcher = async (params: {
  search?: string
  familyId?: string | string[]
  priority?: Priority | Priority[]
  channel?: DistributionChannel[]
  isActive?: boolean
}): Promise<ProductEntity[]> => {
  try {
    const products = await listProductsUseCase({
      filters: {
        name: params.search,
        familyId: params.familyId,
        priority: params.priority,
        channels: params.channel,
        isActive: params.isActive,
      },
    })

    return products
  } catch {
    return []
  }
}
