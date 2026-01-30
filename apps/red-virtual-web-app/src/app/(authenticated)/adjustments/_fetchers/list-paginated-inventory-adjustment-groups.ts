import { AdjustmentType, InventoryAdjustmentStatus } from 'domain-clean/enums'
import { InventoryAdjustmentGroup } from 'domain-clean/inventory-adjustment-group/inventory-adjustment-group.entity'
import { listPaginatedInventoryAdjustmentGroupsUseCase } from 'domain-clean/inventory-adjustment-group/use-cases/list-paginated.use-case'

export const listPaginatedInventoryAdjustmentGroupsFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: InventoryAdjustmentStatus[]
  adjustmentType?: AdjustmentType
  includeRelations?: {
    warehouseInventoryItem?: boolean
    inventoryAdjustmentReason?: boolean
    createdByUser?: boolean
  }
}): Promise<{
  inventoryAdjustmentGroups: InventoryAdjustmentGroup[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const inventoryAdjustmentsResult = await listPaginatedInventoryAdjustmentGroupsUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
        adjustmentType: params.adjustmentType,
      },
      includeRelations: params.includeRelations,
    })

    return {
      inventoryAdjustmentGroups: inventoryAdjustmentsResult.inventoryAdjustmentGroups,
      pagination: inventoryAdjustmentsResult.pagination,
    }
  } catch {
    return {
      inventoryAdjustmentGroups: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
