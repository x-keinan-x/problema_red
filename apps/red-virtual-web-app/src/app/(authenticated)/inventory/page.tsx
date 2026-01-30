import InventoryItemsListTable from './_components/inventory-items.table'
import { listPaginatedInventoryItemsFetcher } from './_fetchers/list-paginated-inventory-items.fetcher'
import { inventoryItemsDataToColumns } from './_utils/get-inventory-items-columns'
import {
  getInventoryItemsListFilters,
  InventoryItemsListSearchParams,
} from './_utils/get-inventory-items-list-filter'

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: InventoryItemsListSearchParams
}) {
  const { paginationData, filters } = getInventoryItemsListFilters(searchParams)

  const { inventoryItems, pagination } =
    await listPaginatedInventoryItemsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
        withStock: filters.withStock,
        familyTypes: filters.familyTypes,
        channels: filters.channels,
        from: filters.from,
        until: filters.until,
      },
    })

  const dataToTable = inventoryItemsDataToColumns(inventoryItems)

  return (
    <div className="space-y-6 px-4">
      <InventoryItemsListTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
