import { InternalSkuDetailRepository } from 'database/repositories'

export const listPaginatedInternalSkuDetailsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}) => {
  const internalSkuRepository = new InternalSkuDetailRepository()

  const { internalSkuDetails, totalCount } = await internalSkuRepository.listPaginated({
    ...params,
  })

  return { internalSkuDetails, pagination: { currentPage: params.page, totalCount } }
}
