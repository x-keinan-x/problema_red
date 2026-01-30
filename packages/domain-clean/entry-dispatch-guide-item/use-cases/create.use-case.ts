import {
  EntryDispatchGuideItemRepository,
  EntryDispatchGuideRepository,
  unitOfWork,
} from 'database'
import { EntryDispatchGuideItemInput } from 'database/schema'

export const createEntryDispatchGuideItemUseCase = async (data: EntryDispatchGuideItemInput) => {
  return await unitOfWork.startTransaction(async (tx) => {
    const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
    const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

    entryDispatchGuideRepository.setContext(tx)
    entryDispatchGuideItemRepository.setContext(tx)

    const entryDispatchGuideItem = await entryDispatchGuideItemRepository.create(data)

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

    return entryDispatchGuideItem
  })
}
