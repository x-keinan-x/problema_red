import { EntryDispatchGuideRepository } from 'database/repositories'

export const getEntryDispatchGuideByIdUseCase = async (params: {
  id: string
  includeRelations?: {
    offeror?: boolean
    offerorStore?: boolean
  }
}) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuide = await entryDispatchGuideRepository.getById(
    params.id,
    params.includeRelations,
  )

  return entryDispatchGuide
}
