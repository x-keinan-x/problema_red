import { OfferorSkuRepository } from 'database/repositories'

export const listPaginatedOfferorSkusUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    offerorId?: string
    internalSkuId?: string
    isActive?: boolean
    search?: string
  }
}) => {
  const offerorSkuRepository = new OfferorSkuRepository()

  const { offerorSkus, totalCount } = await offerorSkuRepository.listPaginated(params)

  return { offerorSkus, pagination: { currentPage: params.page, totalCount } }
}
