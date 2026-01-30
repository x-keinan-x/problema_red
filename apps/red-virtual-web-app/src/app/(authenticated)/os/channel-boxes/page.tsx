import ChannelBoxesListTable from './_components/channel-boxes-list.table'
import { listPaginatedPendingCenterSupplyRequestsFetcher } from './_fetchers/list-paginated-center-supply-requests.fetcher'
import { getChannelBoxesColumns } from './_utils/get-channel-boxes-columns'
import {
  getChannelBoxesListFilters,
  ChannelBoxesSearchParams,
} from './_utils/get-channel-boxes-list-filter'

export default async function ChannelBoxesPage({
  searchParams,
}: {
  searchParams: ChannelBoxesSearchParams
}) {
  const { paginationData, filters } = getChannelBoxesListFilters(searchParams)

  const { centerSupplyRequests, centers, pagination } = await listPaginatedPendingCenterSupplyRequestsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    types: filters.types,
    centerIds: filters.centerIds,
  })

  const centerOptions = centers.map((center) => ({
    id: center.id,
    name: center.name,
    priority: center.priority,
  }))

  const data = getChannelBoxesColumns(centerSupplyRequests)

  return (
    <div className="px-4">
      <ChannelBoxesListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        centers={centerOptions}
      />
    </div>
  )
}
