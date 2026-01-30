import CenterGroupListTable from './_components/center-group-list.table'
import { listPaginatedCenterGroupsFetcher } from './_fetchers/list-paginated-center-groups.fetcher'
import { centerGroupToColumnData } from './_utils/center-group-to-column-data'
import { CenterGroupSearchParams, getCenterGroupListFilters } from './_utils/get-center-group-list-filter'

export default async function CenterGroupsPage({
  searchParams,
}: {
  searchParams: CenterGroupSearchParams
}) {
  const { paginationData, filters } = getCenterGroupListFilters(searchParams)

  const { centerGroups, pagination } = await listPaginatedCenterGroupsFetcher({
    ...paginationData,
    ...filters,
  })

  return (
    <div className="px-4">
      <CenterGroupListTable
        data={centerGroupToColumnData(centerGroups)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
