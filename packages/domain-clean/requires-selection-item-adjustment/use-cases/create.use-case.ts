import {
  RequiresSelectionItemAdjustmentRepository,
  RequiresSelectionItemRepository,
  unitOfWork,
} from 'database'
import { RequiresSelectionItemAdjustmentInput } from 'database/schema'

import { AdjustmentType } from '../../enums'

export const createRequiresSelectionItemAdjustmentUseCase = async (
  data: RequiresSelectionItemAdjustmentInput,
) => {
  return await unitOfWork.startTransaction(async (tx) => {
    if (!data.requiresSelectionItemId) throw new Error('Requires Selection Item Id required')

    const requiresSelectionItemAdjustmentRepository =
      new RequiresSelectionItemAdjustmentRepository()
    const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

    requiresSelectionItemAdjustmentRepository.setContext(tx)
    requiresSelectionItemRepository.setContext(tx)

    const requiresSelectionItemAdjustment =
      await requiresSelectionItemAdjustmentRepository.create(data)

    if (data.adjustmentType === AdjustmentType.NEGATIVE) {
      await requiresSelectionItemRepository.incrementSelectedAmount({
        id: data.requiresSelectionItemId,
        amount: data.quantity,
      })

      await requiresSelectionItemRepository.updateStatusBasedOnSelectedAmount(
        data.requiresSelectionItemId,
      )
    }

    return requiresSelectionItemAdjustment
  })
}
