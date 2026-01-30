import { listPaginatedEntryDispatchGuidesFetcher } from '../_fetchers/list-paginated-entry-dispatch-guides.fetcher'
import {
  EntryDispatchGuideSearchParams,
  getEntryDispatchGuideListFilters,
} from '../_utils/get-entry-dispatch-guide-list-filter'
import EntryDispatchGuideListTable from './_components/entry-dispatch-guides-list.table'
import { mapEntryDispatchGuideToColumnData } from './_utils/map-entry-dispatch-guide-to-column-data'

export default async function EntryDispatchGuidesPage({
  searchParams,
}: {
  searchParams: EntryDispatchGuideSearchParams
}) {
  const { paginationData, filters } = getEntryDispatchGuideListFilters(searchParams)

  const { entryDispatchGuides, pagination } = await listPaginatedEntryDispatchGuidesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: filters.status,
    requiresOfferorCertificate: filters.requiresOfferorCertificate,
    requiresReissue: filters.requiresReissue,
  })

  const data = mapEntryDispatchGuideToColumnData(entryDispatchGuides)

  return (
    <div className="space-y-6 px-4">
      <EntryDispatchGuideListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
