import { EntryDispatchGuide as EntryDispatchGuideEntity } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { listPaginatedEntryDispatchGuidesUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/list-paginated.use-case'
import { EntryDispatchGuideStatus } from 'domain-clean/enums'

export const listPaginatedEntryDispatchGuidesFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  status?: EntryDispatchGuideStatus[]
  requiresOfferorCertificate?: boolean
  requiresReissue?: boolean
  isActive?: boolean
}): Promise<{
  entryDispatchGuides: EntryDispatchGuideEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const entryDispatchGuidesResult = await listPaginatedEntryDispatchGuidesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        status: params.status,
        requiresOfferorCertificate: params.requiresOfferorCertificate,
        requiresReissue: params.requiresReissue,
      },
      includeRelations: {
        offeror: true,
      },
    })

    return {
      entryDispatchGuides: entryDispatchGuidesResult.entryDispatchGuides,
      pagination: entryDispatchGuidesResult.pagination,
    }
  } catch {
    return {
      entryDispatchGuides: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
