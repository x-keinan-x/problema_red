import { WarehouseInventoryItemRepository } from 'database/repositories'
import { WarehouseInventoryItemInput } from 'database/schema'

export const createWartehousInventoryItemUseCase = async (data: WarehouseInventoryItemInput) => {
  const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

  const warehouseInventoryItem = await warehouseInventoryItemRepository.create(data)

  return warehouseInventoryItem
}
