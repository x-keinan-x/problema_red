import { CenterInventoryItemRepository } from 'database/repositories'

export const listPaginatedCenterInventoryItemsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    centerId?: string
    isFood?: boolean
    isAssigned?: boolean
  }
}) => {
  const centerInventoryItemRepository = new CenterInventoryItemRepository()

  const { centerInventoryItems, totalCount } = await centerInventoryItemRepository.listPaginated(params)

  return {
    centerInventoryItems,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
