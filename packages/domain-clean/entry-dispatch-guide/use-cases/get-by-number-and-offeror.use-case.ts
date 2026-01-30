import { EntryDispatchGuideRepository } from 'database/repositories'

export const getEntryDispatchGuideByNumberAndOfferorIdUseCase = async (params: {
  guideNumber: number
  offerorId: string
  includeRelations?: {
    offeror?: boolean
    offerorStore?: boolean
  }
}) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuide = await entryDispatchGuideRepository.getByNumberAndOfferorId(
    params.guideNumber,
    params.offerorId,
    params.includeRelations,
  )

  return entryDispatchGuide
}
