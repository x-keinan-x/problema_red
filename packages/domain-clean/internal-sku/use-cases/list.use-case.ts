import { InternalSkuRepository } from 'database/repositories'
import { Priority } from 'domain-clean/enums'

export const listInternalSkusUseCase = async (params: {
  limit?: number
  offset?: number
  filters?: {
    productId?: string
    code?: string
    priority?: Priority
    isActive?: boolean
  }
}) => {
  const internalSkuRepository = new InternalSkuRepository()

  const internalSkus = await internalSkuRepository.list(params)

  return internalSkus
}
