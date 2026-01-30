import { listPaginatedWarehouseLocationHistoryUseCase } from 'domain-clean/warehouse-inventory-item-location-history/use-cases/list-paginated-warehouse-location-history.use-case'
import { WarehouseInventoryItemLocationHistoryWithRelations } from 'domain-clean/warehouse-inventory-item-location-history/warehouse-inventory-item-location-history.entity'

export const listPaginatedWarehouseLocationsHistoryFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    from?: string
    until?: string
  }
}): Promise<{
  warehouseInventoryItemLocationHistories: WarehouseInventoryItemLocationHistoryWithRelations[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const data = await listPaginatedWarehouseLocationHistoryUseCase(params)

    return {
      warehouseInventoryItemLocationHistories: data.warehouseInventoryItemLocationHistories,
      pagination: data.pagination,
    }
  } catch {
    return {
      warehouseInventoryItemLocationHistories: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
