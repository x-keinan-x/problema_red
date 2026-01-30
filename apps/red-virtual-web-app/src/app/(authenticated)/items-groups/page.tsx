import ItemsGroupListTable from './_components/items-groups-list.table'
import { listPaginatedItemsGroupsFetcher } from './_fetchers/list-paginated-items-groups.fetcher'
import {
  getItemsGroupListFilters,
  ItemsGroupSearchParams,
} from './_utils/get-items-group-list-filters'
import { mapItemsGroupsToColumnData } from './_utils/map-items-groups-to-column-data'

export default async function ItemsGroupsPage({
  searchParams,
}: {
  searchParams: ItemsGroupSearchParams
}) {
  const { paginationData, filters } = getItemsGroupListFilters(searchParams)

  const { itemsGroups, pagination } = await listPaginatedItemsGroupsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: filters.status,
  })

  const data = mapItemsGroupsToColumnData(itemsGroups)

  return (
    <div className="space-y-6 px-4">
      <ItemsGroupListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
