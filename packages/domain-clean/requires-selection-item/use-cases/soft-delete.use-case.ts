import { unitOfWork } from 'database'
import {
  EntryDispatchGuideRepository,
  RequiresSelectionItemRepository,
} from 'database/repositories'

type SoftDeleteRequiresSelectionItemParams = {
  id: string
  requiresSelectionItemId: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteRequiresSelectionItemUseCase = async (
  params: SoftDeleteRequiresSelectionItemParams,
) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  return await unitOfWork.startTransaction(async (tx) => {
    entryDispatchGuideRepository.setContext(tx)
    requiresSelectionItemRepository.setContext(tx)

    const deleted = await requiresSelectionItemRepository.softDelete(
      params.id,
      params.deletedBy,
      params.deletedReason,
    )

    const entryDispatchGuideItemsWeight =
      await entryDispatchGuideRepository.getTotalEntryDispatchGuideItemsWeightByGuideId(
        params.requiresSelectionItemId,
      )

    const requiresSelectionItemsWeight =
      await entryDispatchGuideRepository.getTotalRequiresSelectionItemsWeightByGuideId(
        params.requiresSelectionItemId,
      )

    await entryDispatchGuideRepository.updateGuideWeight(
      params.requiresSelectionItemId,
      entryDispatchGuideItemsWeight + requiresSelectionItemsWeight,
    )

    return deleted
  })
}
