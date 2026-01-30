import { EntryDispatchGuideRepository } from 'database/repositories'

export interface ListEntryDispatchGuidesUseCaseParams {
  limit?: number
  offset?: number
  filters?: {
    offerorId?: string
    offerorStoreId?: string
    guideNumber?: string
  }
}

export const listEntryDispatchGuidesUseCase = async (params: ListEntryDispatchGuidesUseCaseParams) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuides = await entryDispatchGuideRepository.list({
    limit: params.limit,
    offset: params.offset,
    filters: params.filters,
  })

  return entryDispatchGuides
}
