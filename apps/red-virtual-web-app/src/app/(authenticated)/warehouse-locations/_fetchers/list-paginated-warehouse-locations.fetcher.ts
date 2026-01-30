import { listPaginatedWarehouseLocationsUseCase } from 'domain-clean/warehouse-location/use-cases/list-paginated-warehouse-locations.use-case'
import { WarehouseLocationSchema } from 'domain-clean/warehouse-location/warehouse-location.entity'
import { z } from 'zod'

export type WarehouseLocationWithCounts = z.infer<typeof WarehouseLocationSchema> & {
  sublocationsCount: number
  inventoryItemsCount: number
}

export const listPaginatedWarehouseLocationsFetcher = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    isActive?: boolean[]
    withdrawalDate?: string
  }
}): Promise<{
  warehouseLocations: WarehouseLocationWithCounts[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const warehouseLocationsResult = await listPaginatedWarehouseLocationsUseCase(params)

    return {
      warehouseLocations: warehouseLocationsResult.warehouseLocations,
      pagination: warehouseLocationsResult.pagination,
    }
  } catch {
    return {
      warehouseLocations: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
