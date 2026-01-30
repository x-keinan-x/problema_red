import { unitOfWork } from 'database'
import {
  InventoryAdjustmentGroupRepository,
  InventoryAdjustmentRepository,
} from 'database/repositories'
import { InventoryAdjustmentInput } from 'database/schema'

import { AdjustmentType } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases'

export const createInventoryAdjustmentGroupUseCase = async (
  data: Omit<InventoryAdjustmentInput, 'createdBy'>[],
  adjustmentType: AdjustmentType,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const currentUser = await getCurrentUserUseCase()
    const inventoryAdjustmentRepository = new InventoryAdjustmentRepository()
    const inventoryAdjustmentGroupRepository = new InventoryAdjustmentGroupRepository()

    inventoryAdjustmentRepository.setContext(tx)
    inventoryAdjustmentGroupRepository.setContext(tx)

    const inventoryAdjustmentGroup = await inventoryAdjustmentGroupRepository.create({
      createdBy: currentUser.id,
      adjustmentType,
    })

    await inventoryAdjustmentRepository.createMany(
      data.map((adj) => ({
        ...adj,
        createdBy: currentUser.id,
        inventoryAdjustmentGroupId: inventoryAdjustmentGroup.id,
      })),
    )

    return {
      inventoryAdjustmentGroup,
    }
  })
}
