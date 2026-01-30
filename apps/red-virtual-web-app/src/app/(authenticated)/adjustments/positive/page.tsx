import { AdjustmentType } from 'domain-clean/enums'

import InventoryAdjustmentGroupListTable from '../_components/inventory-adjustment-groups-list.table'
import { listPaginatedInventoryAdjustmentGroupsFetcher } from '../_fetchers/list-paginated-inventory-adjustment-groups'
import { getInventoryAdjustmentGroupColumnsData } from '../_utils/get-inventory-adjustment-group-columns-data'
import {
  getInventoryAdjustmentListFilters,
  InventoryAdjustmentSearchParams,
} from '../_utils/get-inventory-adjustment-list-filters'

export default async function PositiveAdjustmentsPage({
  searchParams,
}: {
  searchParams: InventoryAdjustmentSearchParams
}) {
  const { paginationData, filters } = getInventoryAdjustmentListFilters(searchParams)

  const { inventoryAdjustmentGroups, pagination } =
    await listPaginatedInventoryAdjustmentGroupsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      search: filters.searchTerm,
      status: filters.status,
      adjustmentType: AdjustmentType.POSITIVE,
      includeRelations: {
        warehouseInventoryItem: true,
        inventoryAdjustmentReason: true,
        createdByUser: true,
      },
    })

  const data = getInventoryAdjustmentGroupColumnsData(inventoryAdjustmentGroups)

  return (
    <div className="space-y-6 px-4">
      <InventoryAdjustmentGroupListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        isNegativeAdjustemnt={false}
      />
    </div>
  )
}
