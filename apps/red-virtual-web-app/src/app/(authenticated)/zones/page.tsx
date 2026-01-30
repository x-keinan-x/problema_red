import ZoneListTable from './_components/zone-list.table'
import { listPaginatedZonesFetcher } from './_fetchers/list-paginated-zones.fetcher'
import { getZoneColumns } from './_utils/get-zone-columns'
import { getZoneListFilters, ZoneSearchParams } from './_utils/get-zone-list-filters'

export default async function ZonesPage({ searchParams }: { searchParams: ZoneSearchParams }) {
  const { paginationData, filters } = getZoneListFilters(searchParams)

  const { zones, pagination } = await listPaginatedZonesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
  })

  const data = getZoneColumns(zones)

  return (
    <div className="space-y-6 px-4">
      <ZoneListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
