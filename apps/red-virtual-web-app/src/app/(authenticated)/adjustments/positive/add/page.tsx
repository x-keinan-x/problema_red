import { listPaginatedInventoryItemsFetcher } from 'src/app/(authenticated)/inventory/_fetchers/list-paginated-inventory-items.fetcher'
import { inventoryItemsDataToColumns } from 'src/app/(authenticated)/inventory/_utils/get-inventory-items-columns'
import {
  getInventoryItemsListFilters,
  InventoryItemsListSearchParams,
} from 'src/app/(authenticated)/inventory/_utils/get-inventory-items-list-filter'

import { Breadcrumb } from 'ui'

import { AddAdjustmentToGroupTable } from '../../_components/add-adjustment/add-adjustment-to-group-table'

export default async function AddPositiveInventoryAdjustmentPage({
  searchParams,
}: {
  searchParams: InventoryItemsListSearchParams
}) {
  const breadcrumbItems = [
    { title: 'Ajustes' },
    { title: 'Ajustes Positivos', href: '/adjustments/positive' },
    { title: 'Inventario disponibles' },
  ]

  const { paginationData, filters } = getInventoryItemsListFilters(searchParams)

  const { inventoryItems, pagination } = await listPaginatedInventoryItemsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    filters: {
      search: filters.searchTerm,
    },
  })

  const dataToTable = inventoryItemsDataToColumns(inventoryItems)

  return (
    <>
      <header className="w-full border-b bg-secondary-background/50 py-3 pl-8 pr-5">
        <Breadcrumb items={breadcrumbItems} />
      </header>

      <AddAdjustmentToGroupTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        isNegativeAdjustment={false}
      />
    </>
  )
}
