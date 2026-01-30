import { OfferItemRepository, WarehouseInventoryItemRepository, WarehouseLocationRepository } from 'database'
import { WarehouseInventoryItem } from 'domain-clean/warehouse-inventory-item/warehouse-inventory-item.entity'
import { WarehouseSublocation } from 'domain-clean/warehouse-sublocation/warehouse-sublocation.entity'

export type WarehouseLocationDetail = {
  sublocation: WarehouseSublocation
  warehouseInventoryItems: WarehouseInventoryItem[]
}[]

export const getWarehouseLocationDetailUseCase = async (id: string, withdrawalDate?: string) => {
  const warehouseLocationRepository = new WarehouseLocationRepository()
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()
  const offerItemRepository = new OfferItemRepository()

  const warehouseLocation = await warehouseLocationRepository.getById(id)

  if (!warehouseLocation) {
    throw new Error('Warehouse location not found')
  }

  const sublocations = warehouseLocation.warehouseSublocations ?? []

  const warehouseSublocations = await Promise.all(
    sublocations.map(async (sublocation) => {
      let warehouseInventoryItems = []
      const offerItemQuantityMap: Record<string, number> = {}

      if (withdrawalDate) {
        const offerItems = await offerItemRepository.list({
          filters: { withdrawalDate, warehouseSublocationId: sublocation.id },
        })

        offerItems.forEach((offerItem) => {
          const currentQuantity = offerItemQuantityMap[offerItem.warehouseInventoryItemId] || 0
          offerItemQuantityMap[offerItem.warehouseInventoryItemId] = currentQuantity + offerItem.quantity
        })

        const warehouseInventoryItemIds = offerItems.map((offerItem) => offerItem.warehouseInventoryItemId)
        warehouseInventoryItems = await warehouseInventoryItemRepository.list({
          filters: {
            warehouseSublocationId: sublocation.id,
            warehouseInventoryItemIds,
            withStock: [true, false],
          },
        })

        warehouseInventoryItems = warehouseInventoryItems.map((item) => {
          const offerItemQuantity = offerItemQuantityMap[item.id] || 0

          item.quantity = offerItemQuantity

          return item
        })
      } else {
        warehouseInventoryItems = await warehouseInventoryItemRepository.list({
          filters: { warehouseSublocationId: sublocation.id },
        })
      }

      return {
        sublocation,
        warehouseInventoryItems,
      }
    }),
  )

  return warehouseSublocations
}
