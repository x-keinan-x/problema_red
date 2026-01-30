import { EntryDispatchGuide as EntryDispatchGuideEntity } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'
import { listPaginatedPendingEntryDispatchGuidesUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/list-pending-paginated.use-case'
import { DistributionChannel } from 'domain-clean/enums'

export const listPaginatedPendingEntryDispatchGuidesFetcher = async (params: {
  page: number
  pageSize: number
  search?: string
  channels?: DistributionChannel[]
  offerors?: string[]
}): Promise<{
  pendingEntryDispatchGuides: EntryDispatchGuideEntity[]
  pagination: {
    currentPage: number
    totalCount: number
  }
}> => {
  try {
    const pendingEntryDispatchGuidesResult = await listPaginatedPendingEntryDispatchGuidesUseCase({
      page: params.page,
      pageSize: params.pageSize,
      filters: {
        search: params.search,
        channels: params.channels,
        offerors: params.offerors,
      },
      includeRelations: {
        offeror: true,
      },
    })

    return {
      pendingEntryDispatchGuides: pendingEntryDispatchGuidesResult.entryDispatchGuides,
      pagination: pendingEntryDispatchGuidesResult.pagination,
    }
  } catch {
    return {
      pendingEntryDispatchGuides: [],
      pagination: {
        currentPage: params.page,
        totalCount: 0,
      },
    }
  }
}
