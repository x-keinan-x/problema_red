import RequiresSelectionListTable from './_components/requires-selection-list.table'
import { listPaginatedRequiresSelectionItemsFetcher } from './_fetchers/list-paginated-requires-selection-items'
import {
  getRequiresSelectionListFilters,
  RequiresSelectionSearchParams,
} from './_utils/get-requires-selection-list-filter'
import { requiresSelectionItemRepositoryItemDataToColumns } from './_utils/requires-selection-item-to-columns'

export default async function RequiresSelectionDataTable({
  searchParams,
}: {
  searchParams: RequiresSelectionSearchParams
}) {
  const { paginationData, filters } = getRequiresSelectionListFilters(searchParams)

  const { requiresSelectionItems, pagination } = await listPaginatedRequiresSelectionItemsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    filters: {
      search: filters.searchTerm,
      status: filters.status,
    },
    includeRelations: {
      internalSku: true,
      internalSkuDetail: true,
    },
  })

  const dataToTable = requiresSelectionItemRepositoryItemDataToColumns(requiresSelectionItems)

  return (
    <div className="space-y-6 px-4">
      <RequiresSelectionListTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
