import { EntryDispatchGuideItemRepository, RequiresSelectionItemRepository } from 'database'

export const listEntryDispatchGuideItemWithRequiresSelectionItemsUseCase = async (params: {
  filters?: {
    entryDispatchGuideId?: string
  }
  includeRelations?: {
    entryDispatchGuide?: boolean
    packaging?: boolean
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  const entryDispatchGuideItem = await entryDispatchGuideItemRepository.list({
    ...params,
    filters: {
      ...params.filters,
      addedLater: false,
    },
  })
  const requireSelectionItem = await requiresSelectionItemRepository.list(params)

  return {
    entryDispatchGuideItems: entryDispatchGuideItem,
    requiresSelectionItems: requireSelectionItem,
  }
}
