import { RequiresSelectionItemRepository } from 'database/repositories'
import { RequiresSelectionItemUpdate } from 'database/schema'

export const updateRequiresSelectionItemUseCase = async (data: RequiresSelectionItemUpdate) => {
  const requiresSelectionItemRepository = new RequiresSelectionItemRepository()

  const requiresSelectionItem = await requiresSelectionItemRepository.update(data)

  return requiresSelectionItem
}
