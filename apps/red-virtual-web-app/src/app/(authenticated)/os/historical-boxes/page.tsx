import HistoricalBoxesListTable from './_components/historical-boxes-list.table'
import { listPaginatedHistoricalCenterSupplyRequestsFetcher } from './_fetchers/list-paginated-historical-center-supply-requests.fetcher'
import { listPaginatedHistoricalDonationCorrelativesFetcher } from './_fetchers/list-paginated-historical-donation-correlatives.fetcher'
import { getHistoricalBoxesDirectColumns } from './_utils/get-historical-boxes-direct-columns'
import {
  getHistoricalBoxesListFilters,
  HistoricalBoxesSearchParams,
} from './_utils/get-historical-boxes-filter'
import { getHistoricalBoxesWarehouseColumns } from './_utils/get-historical-boxes-warehose-columns'

export default async function HistoricalBoxesPage({
  searchParams,
}: {
  searchParams: HistoricalBoxesSearchParams
}) {
  const { paginationData, filters } = getHistoricalBoxesListFilters(searchParams)

  const { donationCorrelatives, pagination } = await listPaginatedHistoricalDonationCorrelativesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    from: filters.from,
    until: filters.until,
  })

  const directData = getHistoricalBoxesDirectColumns(donationCorrelatives)

  const { centerSupplyRequests, pagination: centerSupplyRequestsPagination } = await listPaginatedHistoricalCenterSupplyRequestsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    from: filters.from,
    until: filters.until,
  })

  const warehouseData = getHistoricalBoxesWarehouseColumns(centerSupplyRequests)

  return (
    <div className="px-4">
      <HistoricalBoxesListTable
        directData={directData}
        warehouseData={warehouseData}
        directPagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        warehousePagination={{
          ...centerSupplyRequestsPagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
