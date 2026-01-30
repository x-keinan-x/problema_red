import { listPaginatedWarehouseLocationsFetcher } from '../warehouse-locations/_fetchers/list-paginated-warehouse-locations.fetcher'
import PrePickingTable from './_components/pre-picking.table'
import { getPrePickingColumns } from './_utils/get-pre-picking-columns'
import { getPrePickingListFilters, PrePickingListSearchParams } from './_utils/get-pre-picking-list-filter'

export default async function PrePickingPage({
  searchParams,
}: {
  searchParams: PrePickingListSearchParams
}) {
  const { paginationData, filters } = getPrePickingListFilters(searchParams)

  const { warehouseLocations, pagination } =
    await listPaginatedWarehouseLocationsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
        withdrawalDate: filters.withdrawalDate ?? new Date().toISOString(),
      },
    })

  const dataToTable = getPrePickingColumns(warehouseLocations)

  return (
    <div className="space-y-6 px-4">
      <PrePickingTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        withdrawalDate={filters.withdrawalDate ?? new Date().toISOString()}
      />
    </div>
  )
}
