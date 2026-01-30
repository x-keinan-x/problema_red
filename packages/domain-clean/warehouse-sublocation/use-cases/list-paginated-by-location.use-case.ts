import { WarehouseInventoryItemRepository, WarehouseSublocationRepository } from 'database'

export const listPaginatedSublocationsByLocationUseCase = async (params: {
  warehouseLocationId: string
  page: number
  pageSize: number
  filters?: {
    search?: string
    isActive?: boolean
  }
}) => {
  const warehouseSublocationRepository = new WarehouseSublocationRepository()
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

  const { warehouseSublocations, totalCount } = await warehouseSublocationRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: {
      locationId: params.warehouseLocationId,
    },
  })

  const sublocationsWithCounts = await Promise.all(
    warehouseSublocations.map(async (sublocation) => {
      const inventoryItemsCount = await warehouseInventoryItemRepository.count({
        filters: { warehouseSublocationId: sublocation.id },
      })

      return {
        ...sublocation.toObject(),
        inventoryItemsCount,
      }
    }),
  )

  return {
    warehouseSublocations: sublocationsWithCounts,
    pagination: {
      currentPage: params.page,
      totalCount,
      pageSize: params.pageSize,
    },
  }
}
