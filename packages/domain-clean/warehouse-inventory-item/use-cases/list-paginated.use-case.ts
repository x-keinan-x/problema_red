import { WarehouseInventoryItemRepository } from 'database/repositories'
import { DistributionChannel, FamilyType } from 'domain-clean/enums'

export const listPaginatedWarehouseInventoryItemsUseCase = async (params: {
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
}) => {
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

  const { warehouseInventoryItems, totalCount } =
    await warehouseInventoryItemRepository.listPaginated({
      ...params,
      filters: params.filters,
      includeRelations: {
        SKU: true,
        entryDispatchGuideItem: true,
      }
    })

  return { warehouseInventoryItems, pagination: { currentPage: params.page, totalCount } }
}
