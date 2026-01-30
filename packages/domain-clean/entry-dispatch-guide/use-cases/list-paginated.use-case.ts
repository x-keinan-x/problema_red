import { EntryDispatchGuideRepository } from 'database/repositories'

import { EntryDispatchGuideStatus } from '../../enums'

export interface ListPaginatedEntryDispatchGuidesUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    offerorId?: string
    offerorStoreId?: string
    guideNumber?: string
    search?: string
    status?: EntryDispatchGuideStatus[]
    requiresOfferorCertificate?: boolean
    requiresReissue?: boolean
  }
  includeRelations?: {
    offeror?: boolean
  }
}

export const listPaginatedEntryDispatchGuidesUseCase = async (
  params: ListPaginatedEntryDispatchGuidesUseCaseParams,
) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const { entryDispatchGuides, totalCount } = await entryDispatchGuideRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: params.filters,
    includeRelations: params.includeRelations,
  })

  return {
    entryDispatchGuides,
    pagination: {
      currentPage: params.page,
      totalCount,
    },
  }
}
