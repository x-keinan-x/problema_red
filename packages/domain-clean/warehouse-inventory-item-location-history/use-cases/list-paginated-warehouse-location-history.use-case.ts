import { WarehouseInventoryItemLocationHistoryRepository } from 'database'

export const listPaginatedWarehouseLocationHistoryUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    from?: string
    until?: string
  }
}) => {
  const warehouseInventoryItemLocationHistoryRepository = new WarehouseInventoryItemLocationHistoryRepository()

  const { warehouseInventoryItemLocationHistories, totalCount } = await warehouseInventoryItemLocationHistoryRepository.listPaginated(params)

  return { warehouseInventoryItemLocationHistories, pagination: { currentPage: params.page, totalCount } }
}
