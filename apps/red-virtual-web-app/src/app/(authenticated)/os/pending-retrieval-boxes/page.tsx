import PendingRetrievalBoxesListTable from './_components/pending-retrieval-boxes-list.table'
import { listPaginatedAcceptedCenterSupplyRequestsFetcher } from './_fetchers/list-paginated-accepted-center-supply-requests.fetcher'
import { listPaginatedPendingDonationCorrelativesFetcher } from './_fetchers/list-paginated-pending-donation-correlatives.fetcher'
import { getPendingRetrievalBoxesListFilters, PendingRetrievalBoxesSearchParams } from './_utils/get-pending-retrieval-boxes-filter'
import { getPendingRetrievalDirectRows } from './_utils/get-pending-retrieval-direct-rows'
import { getPendingRetrievalWarehouseRows } from './_utils/get-pending-retrieval-warehouse-rows'

export default async function PendingRetrievalBoxesPage({ searchParams }: { searchParams: PendingRetrievalBoxesSearchParams }) {
  const { paginationData, filters, defaultTab } = getPendingRetrievalBoxesListFilters(searchParams)

  const { donationCorrelatives, pagination } = await listPaginatedPendingDonationCorrelativesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    types: filters.rdtTypes,
    offerorIds: filters.offerorIds,
  })

  const directData = getPendingRetrievalDirectRows(donationCorrelatives)

  const { centerSupplyRequests, centers, pagination: warehousePagination } =
    await listPaginatedAcceptedCenterSupplyRequestsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      types: filters.warehouseTypes,
      centerIds: filters.centerIds,
    })

  const centerOptions = centers.map((center) => ({
    id: center.id,
    value: center.name,
    priority: center.priority,
  }))

  const warehouseData = getPendingRetrievalWarehouseRows(centerSupplyRequests)

  return (
    <div className="px-4">
      <PendingRetrievalBoxesListTable
        directData={directData}
        warehouseData={warehouseData}
        directPagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        warehousePagination={{
          ...warehousePagination,
          pageSize: paginationData.pageSize,
        }}
        defaultTab={defaultTab}
        centerOptions={centerOptions}
      />
    </div>
  )
}
