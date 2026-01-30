import { InternalSkuDetailRepository } from 'database/repositories'

export const listPaginatedInternalSkuWithProductAndFamilyUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
  }
}) => {
  const internalSkuRepository = new InternalSkuDetailRepository()

  const { internalSkuWithRelations, totalCount } =
    await internalSkuRepository.listPaginatedWithProductAndFamily({
      ...params,
    })

  return { internalSkuWithRelations, pagination: { currentPage: params.page, totalCount } }
}
