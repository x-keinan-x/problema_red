import { unitOfWork } from 'database'
import {
  InventoryAdjustmentGroupRepository,
  InventoryAdjustmentRepository,
  WarehouseInventoryItemRepository,
} from 'database/repositories'

import { AdjustmentType, InventoryAdjustmentStatus } from '../../enums'

export const updateInventoryAdjustmentGroupStatusUseCase = async (
  id: string,
  status: InventoryAdjustmentStatus,
  rejectedReason?: string,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const inventoryAdjustmentRepository = new InventoryAdjustmentRepository()
    const inventoryAdjustmentGroupRepository = new InventoryAdjustmentGroupRepository()
    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    inventoryAdjustmentRepository.setContext(tx)
    inventoryAdjustmentGroupRepository.setContext(tx)
    warehouseInventoryItemRepository.setContext(tx)

    const inventoryAdjustmentGroup = await inventoryAdjustmentGroupRepository.update({
      id,
      status,
      rejectedReason,
    })

    const warehouseItemIds = await inventoryAdjustmentRepository.updateStatusByGroupId(
      id,
      status,
      rejectedReason,
    )

    if (status === InventoryAdjustmentStatus.VALIDATED) {
      await warehouseInventoryItemRepository.activateMany(warehouseItemIds)

      const adjustments = await inventoryAdjustmentRepository.findByGroupId(id)

      for (const adj of adjustments) {
        const difference =
          adj.adjustmentType === AdjustmentType.POSITIVE ? adj.quantity : -adj.quantity

        await warehouseInventoryItemRepository.adjustAvailableQuantity(
          adj.warehouseInventoryItemId,
          difference,
        )
      }
    }

    return {
      inventoryAdjustmentGroup,
    }
  })
}
