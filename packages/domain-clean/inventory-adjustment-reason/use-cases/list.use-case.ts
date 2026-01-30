import { InventoryAdjustmentReasonRepository } from 'database/repositories'

import { AdjustmentType } from '../../enums'

export const listInventoryAdjustmentReasonsUseCase = async (params: {
  filters?: {
    adjustmentType?: AdjustmentType
  }
}) => {
  const inventoryAdjustmentReasonRepository = new InventoryAdjustmentReasonRepository()

  const inventoryAdjustmentReasons = await inventoryAdjustmentReasonRepository.list(params)

  return { inventoryAdjustmentReasons }
}
