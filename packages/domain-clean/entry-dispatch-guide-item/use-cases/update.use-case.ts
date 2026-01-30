import { EntryDispatchGuideItemRepository } from 'database/repositories'
import { EntryDispatchGuideItemUpdate } from 'database/schema'

export const updateEntryDispatchGuideItemUseCase = async (data: EntryDispatchGuideItemUpdate) => {
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  const entryDispatchGuideItem = await entryDispatchGuideItemRepository.update(data)

  return entryDispatchGuideItem
}
