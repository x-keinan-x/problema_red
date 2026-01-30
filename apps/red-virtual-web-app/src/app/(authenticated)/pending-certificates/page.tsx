import PendingEntryDispatchGuideListTable from './_components/pending-entry-dispatch-guides-list.table'
import { listPaginatedPendingEntryDispatchGuidesFetcher } from './_fetchers/list-paginated-entry-dispatch-guides.fetcher'
import { getPendingEntryDispatchGuideColumns } from './_utils/get-pending-entry-dispatch-guide-column'
import {
  PendingEntryDispatchGuideSearchParams,
  getPendingEntryDispatchGuideListFilters,
} from './_utils/get-pending-entry-dispatch-guide-list-filter'

export default async function PendingEntryDispatchGuidePage({
  searchParams,
}: {
  searchParams: PendingEntryDispatchGuideSearchParams
}) {
  const { paginationData, filters } = getPendingEntryDispatchGuideListFilters(searchParams)

  const { pendingEntryDispatchGuides, pagination } = await listPaginatedPendingEntryDispatchGuidesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    channels: filters.channels,
    offerors: filters.offerors,
  })

  const data = getPendingEntryDispatchGuideColumns(pendingEntryDispatchGuides)

  return (
    <div className="space-y-6 px-4">
      <PendingEntryDispatchGuideListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
