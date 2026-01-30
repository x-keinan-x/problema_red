import { RequiresSelectionItemRepository } from 'database'

export const listRequiresSelectionItemUseCase = async (params: {
  filters?: {
    entryDispatchGuideId?: string
  }
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  const requiresSelectionItem = await requiresSelectionItemRepository.list(params)

  return requiresSelectionItem
}
