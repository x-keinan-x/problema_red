import { RequiresSelectionItemRepository } from 'database/repositories'

export const getRequiresSelectionItemByIdUseCase = async (params: {
  id: string
  includeRelations?: {
    internalSku?: boolean
    internalSkuDetail?: boolean
  }
}) => {
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  const requiresSelectionItem = await requiresSelectionItemRepository.getById(params)

  return requiresSelectionItem
}
