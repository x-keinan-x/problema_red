import { EntryDispatchGuideRepository } from 'database/repositories'

import { DistributionChannel } from '../../enums'

export interface ListPaginatedPendingEntryDispatchGuidesUseCaseParams {
  page: number
  pageSize: number
  filters?: {
    offerors?: string[]
    channels?: DistributionChannel[]
    search?: string
  }
  includeRelations?: {
    offeror?: boolean
  }
}

export const listPaginatedPendingEntryDispatchGuidesUseCase = async (
  params: ListPaginatedPendingEntryDispatchGuidesUseCaseParams,
) => {
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const { entryDispatchGuides, totalCount } = await entryDispatchGuideRepository.listPaginated({
    page: params.page,
    pageSize: params.pageSize,
    filters: {
      ...params.filters,
      offerorCertificateId: null,
      requiresOfferorCertificate: true
    },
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
