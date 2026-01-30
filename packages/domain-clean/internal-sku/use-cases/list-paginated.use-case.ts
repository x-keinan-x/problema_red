import { InternalSkuRepository } from 'database/repositories'
import { Priority } from 'domain-clean/enums'

export const listPaginatedInternalSkusUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    productId?: string
    code?: string
    priority?: Priority
    isActive?: boolean
    search?: string
  }
  includeRelations?: {
    internalSkuDetail?: boolean
    product?: boolean
  }
}) => {
  const internalSkuRepository = new InternalSkuRepository()

  const { internalSkus, totalCount } = await internalSkuRepository.listPaginated(params)

  return { internalSkus, pagination: { currentPage: params.page, totalCount } }
}
