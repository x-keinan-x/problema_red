import { OfferItemRepository } from 'database/repositories'

export const listPaginatedOfferItemsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    offerId?: string
  }
}) => {
  const offerItemRepository = new OfferItemRepository()

  const { offerItems, totalCount } = await offerItemRepository.listPaginated(params)

  return {
    offerItems,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
