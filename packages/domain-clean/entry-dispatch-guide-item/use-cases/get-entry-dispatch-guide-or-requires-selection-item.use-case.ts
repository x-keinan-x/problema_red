import {
  EntryDispatchGuideItemRepository,
  RequiresSelectionItemRepository,
} from 'database/repositories'

export const getEntryDispatchGuideOrRequiresSelectionItemByIdUseCase = async (params: {
  id: string
  requiresSelection: boolean
  includeRelations?: {
    packaging?: boolean
    internalSku?: boolean
  }
}) => {
  let item = null

  if (params.requiresSelection) {
    const requiresSelectionItemRepository = new RequiresSelectionItemRepository()
    item = await requiresSelectionItemRepository.getById(params)
  } else {
    const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()
    item = await entryDispatchGuideItemRepository.getById(params)
  }

  return item
}
