import { EntryDispatchGuideItemRepository } from 'database/repositories'

export const getEntryDispatchGuideItemByIdUseCase = async (params: {
  id: string
  includeRelations?: {
    packaging?: boolean
    internalSku?: boolean
  }
}) => {
  const entryDispatchGuideItemRepository = new EntryDispatchGuideItemRepository()

  const entryDispatchGuideItem = await entryDispatchGuideItemRepository.getById(params)

  return entryDispatchGuideItem
}
