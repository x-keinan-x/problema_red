import { unitOfWork } from 'database'
import {
  EntryDispatchGuideItemRepository,
  EntryDispatchGuideRepository,
} from 'database/repositories'

type SoftDeleteEntryDispatchGuideItemParams = {
  id: string
  entryDispatchGuideId: string
  deletedBy: string
  deletedReason?: string | null
}

export const softDeleteEntryDispatchGuideItemUseCase = async (
  params: SoftDeleteEntryDispatchGuideItemParams,
) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  return await unitOfWork.startTransaction(async (tx) => {
    entryDispatchGuideRepository.setContext(tx)
    entryDispatchGuideItemRepository.setContext(tx)

    const deleted = await entryDispatchGuideItemRepository.softDelete(
      params.id,
      params.deletedBy,
      params.deletedReason,
    )

    const entryDispatchGuideItemsWeight =
      await entryDispatchGuideRepository.getTotalEntryDispatchGuideItemsWeightByGuideId(
        params.entryDispatchGuideId,
      )

    const requiresSelectionItemsWeight =
      await entryDispatchGuideRepository.getTotalRequiresSelectionItemsWeightByGuideId(
        params.entryDispatchGuideId,
      )

    await entryDispatchGuideRepository.updateGuideWeight(
      params.entryDispatchGuideId,
      entryDispatchGuideItemsWeight + requiresSelectionItemsWeight,
    )

    return deleted
  })
}
