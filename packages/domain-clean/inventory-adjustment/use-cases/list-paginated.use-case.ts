import { InventoryAdjustmentRepository } from 'database/repositories'

import { AdjustmentType, InventoryAdjustmentStatus } from '../../enums'

export interface ListPaginatedInventoryAdjustmentsUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    search?: string
    status?: InventoryAdjustmentStatus[]
    adjustmentType?: AdjustmentType
  }
  includeRelations?: {
    warehouseInventoryItem?: boolean
    inventoryAdjustmentReason?: boolean
    createdByUser?: boolean
  }
}

export const listPaginatedInventoryAdjustmentsUseCase = async (
  params: ListPaginatedInventoryAdjustmentsUseCaseParams,
) => {
  const entryDispatchGuideRepository = new InventoryAdjustmentRepository()

  const { inventoryAdjustments, totalCount } = await entryDispatchGuideRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: params.filters,
    includeRelations: params.includeRelations,
  })

  return {
    inventoryAdjustments,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
