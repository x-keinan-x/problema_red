import { DistributionChannel, FamilyType } from 'domain-clean/enums'
import { listPaginatedWarehouseInventoryItemsUseCase } from 'domain-clean/warehouse-inventory-item/use-cases/list-paginated.use-case'
import { WarehouseInventoryItem } from 'domain-clean/warehouse-inventory-item/warehouse-inventory-item.entity'

export const listPaginatedInventoryItemsFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    withStock?: boolean[]
    familyTypes?: FamilyType[]
    channels?: DistributionChannel[]
    from?: string
    until?: string
  }
}): Promise<{
  inventoryItems: WarehouseInventoryItem[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const warehouseInventoryItemsResult = await listPaginatedWarehouseInventoryItemsUseCase(params)

    return {
      inventoryItems: warehouseInventoryItemsResult.warehouseInventoryItems,
      pagination: warehouseInventoryItemsResult.pagination,
    }
  } catch {
    return {
      inventoryItems: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
