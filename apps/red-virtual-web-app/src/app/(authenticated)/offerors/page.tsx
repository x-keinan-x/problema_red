import OfferorListTable from './_components/offeror-list.table'
import { listPaginatedOfferorsFetcher } from './_fetchers/list-paginated-offerors.fetcher'
import { getOfferorListFilters, OfferorSearchParams } from './_utils/get-offeror-list-filter'
import { offerorDataToColumns } from './_utils/offeror-data-to-columns'

export default async function OfferorsDataTable({
  searchParams,
}: {
  searchParams: OfferorSearchParams
}) {
  const { paginationData, filters } = getOfferorListFilters(searchParams)

  const { offerors, pagination } = await listPaginatedOfferorsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: filters.status,
    communes: filters.communes,
    regions: filters.regions,
    distributionChannels: filters.distributionChannels,
    sortBy: filters.sortBy,
    sortDirection: filters.sortDirection,
  })

  return (
    <div className="px-4">
      <OfferorListTable
        data={offerors.map(offerorDataToColumns)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
