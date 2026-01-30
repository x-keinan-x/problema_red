import { WarehouseLocationRepository } from 'database'

export const listPaginatedWarehouseLocationsUseCase = async (params: {
  page: number
  pageSize: number
  filters?: {
    search?: string
    isActive?: boolean[]
    withdrawalDate?: string
  }
}) => {
  const warehouseLocationRepository = new WarehouseLocationRepository()

  const { warehouseLocations, totalCount } = await warehouseLocationRepository.listPaginated(params)
  
  const locationsWithCounts = warehouseLocations.map((item) => ({
    ...item.location.toObject(),
    sublocationsCount: item.sublocationsCount,
    inventoryItemsCount: item.inventoryItemsCount
  }))

  return { warehouseLocations: locationsWithCounts, pagination: { currentPage: params.page, totalCount } }
}
