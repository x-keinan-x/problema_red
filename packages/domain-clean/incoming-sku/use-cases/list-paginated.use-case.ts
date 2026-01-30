import { IncomingSkuRepository } from 'database'

import { IncomingSkuStatus } from '../../enums'

export const listPaginatedIncomingSkusUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    offerorId?: string
    status?: IncomingSkuStatus
  }
  includeRelations?: {
    offeror?: boolean
  }
}) => {
  const incomingSkuRepository = new IncomingSkuRepository()

  const { incomingSkus, totalCount } = await incomingSkuRepository.listPaginated(params)

  return {
    incomingSkus,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
