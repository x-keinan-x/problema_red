import { InventoryAdjustmentGroupRepository } from 'database/repositories'

export const getInventoryAdjustmentGroupUseCase = async (
  id: string,
  includeRelations?: { inventoryAdjustments: boolean },
) => {
  const inventoryAdjustmentGroupRepository = new InventoryAdjustmentGroupRepository()

  const inventoryAdjustmentGroup = await inventoryAdjustmentGroupRepository.getById(
    id,
    includeRelations,
  )

  return inventoryAdjustmentGroup
}
