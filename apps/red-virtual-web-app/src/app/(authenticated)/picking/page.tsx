import PickingListTable from './_components/picking-list.table'
import { listCenterGroupsFetcher } from './_fetchers/list-center-groups.fetcher'
import { listPaginatedPickingCenterSupplyRequestsFetcher } from './_fetchers/list-paginated-picking-center-supply-requests.fetcher'
import { PickingSearchParams, getPickingListFilters } from './_utils/get-picking-list-filter'
import { pickingToColumnData } from './_utils/picking-to-column-data'

export default async function PickingPage({
  searchParams,
}: {
  searchParams: PickingSearchParams
}) {
  const { paginationData, filters } = getPickingListFilters(searchParams)

  const [pickingResult, centerGroups] = await Promise.all([
    listPaginatedPickingCenterSupplyRequestsFetcher({
      ...paginationData,
      ...filters,
    }),
    listCenterGroupsFetcher(),
  ])

  const { centerSupplyRequests, pagination } = pickingResult

  const centerGroupsOptions = centerGroups.map((centerGroup) => ({
    value: centerGroup.id,
    label: centerGroup.name,
  }))

  const centerGroupsMap = new Map(centerGroups.map((cg) => [cg.id, cg.name]))

  return (
    <div className="px-4">
      <PickingListTable
        data={pickingToColumnData(centerSupplyRequests, centerGroupsMap)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        centerGroups={centerGroupsOptions}
      />
    </div>
  )
}
