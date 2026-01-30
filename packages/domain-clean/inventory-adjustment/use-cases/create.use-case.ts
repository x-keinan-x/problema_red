import { InventoryAdjustmentRepository } from 'database/repositories'
import { InventoryAdjustmentInput } from 'database/schema'

import { getCurrentUserUseCase } from '../../user/use-cases'

export const createInventoryAdjustmentUseCase = async (
  params: Omit<InventoryAdjustmentInput, 'createdBy'>,
) => {
  const currentUser = await getCurrentUserUseCase()
  const inventoryAdjustmentRepository = new InventoryAdjustmentRepository()

  const inventoryAdjustment = await inventoryAdjustmentRepository.create({
    ...params,
    createdBy: currentUser.id,
  })

  return inventoryAdjustment
}
