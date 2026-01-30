import { EntryDispatchGuideRepository, RequiresSelectionItemRepository, unitOfWork } from 'database'
import { RequiresSelectionItemInput } from 'database/schema'

export const createRequiresSelectionItemUseCase = async (data: RequiresSelectionItemInput) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

    entryDispatchGuideRepository.setContext(tx)
    requiresSelectionItemRepository.setContext(tx)

    const requiresSelectionItem = await requiresSelectionItemRepository.create(data)

    const entryDispatchGuideItemsWeight =
      await entryDispatchGuideRepository.getTotalEntryDispatchGuideItemsWeightByGuideId(
        data.entryDispatchGuideId,
      )

    const requiresSelectionItemsWeight =
      await entryDispatchGuideRepository.getTotalRequiresSelectionItemsWeightByGuideId(
        data.entryDispatchGuideId,
      )

    await entryDispatchGuideRepository.updateGuideWeight(
      data.entryDispatchGuideId,
      entryDispatchGuideItemsWeight + requiresSelectionItemsWeight,
    )

    return requiresSelectionItem
  })
}
