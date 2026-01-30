import RDTBoxesListTable from './_components/rdt-boxes-list.table'
import { listPaginatedAvailableDonationCorrelativesFetcher } from './_fetchers/list-paginated-available-donation-correlatives.fetcher'
import { getRDTBoxesColumns } from './_utils/get-rdt-boxes-columns'
import { getRDTBoxesListFilters, RDTBoxesSearchParams } from './_utils/get-rdt-boxes-list-filter'

export default async function RDTBoxesPage({ searchParams }: { searchParams: RDTBoxesSearchParams }) {
  const { paginationData, filters } = getRDTBoxesListFilters(searchParams)

  const { donationCorrelatives, centers, pagination } = await listPaginatedAvailableDonationCorrelativesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    types: filters.types,
    centerIds: filters.centerIds,
  })

  const centerOptions = centers.map((center) => ({
    id: center.id,
    value: center.name,
  }))

  const data = getRDTBoxesColumns(donationCorrelatives)

  return (
    <div className="px-4">
      <RDTBoxesListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        centerOptions={centerOptions}
      />
    </div>
  )
}
