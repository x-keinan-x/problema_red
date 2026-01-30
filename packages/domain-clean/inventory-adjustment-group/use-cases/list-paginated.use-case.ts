import { InventoryAdjustmentGroupRepository } from 'database/repositories'

import { AdjustmentType, InventoryAdjustmentStatus } from '../../enums'

export interface ListPaginatedInventoryAdjustmentGroupsUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: InventoryAdjustmentStatus[]
    adjustmentType?: AdjustmentType
  }
  includeRelations?: {
    createdByUser?: boolean
  }
}

export const listPaginatedInventoryAdjustmentGroupsUseCase = async (
  params: ListPaginatedInventoryAdjustmentGroupsUseCaseParams,
) => {
  const inventoryAdjustmentGroupRepository = new InventoryAdjustmentGroupRepository()

  const { inventoryAdjustmentGroups, totalCount } =
    await inventoryAdjustmentGroupRepository.listPaginated({
      page: params.page,
      pageSize: params.pageSize,
      filters: params.filters,
      includeRelations: params.includeRelations,
    })

  return {
    inventoryAdjustmentGroups,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
