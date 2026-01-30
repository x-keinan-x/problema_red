import { EntryDispatchGuideItemRepository } from 'database'

export const listEntryDispatchGuideItemUseCase = async (params: {
  filters?: {
    entryDispatchGuideId?: string
    itemsGroupId?: string
  }
  includeRelations?: {
    entryDispatchGuide?: boolean
    packaging?: boolean
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  const entryDispatchGuideItem = await entryDispatchGuideItemRepository.list(params)

  return entryDispatchGuideItem
}
