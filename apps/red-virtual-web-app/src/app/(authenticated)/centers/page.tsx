import { listPaginatedCentersFetcher } from '../os/_fetchers/list-paginated-centers.fetcher'
import CenterListTable from './_components/center-list.table'
import { centerToColumnData } from './_utils/center-to-column-data'
import { CenterSearchParams, getCenterListFilters } from './_utils/get-center-list-filter'

export default async function SocialOrganizationDataTable({
  searchParams,
}: {
  searchParams: CenterSearchParams
}) {
  const { paginationData, filters } = getCenterListFilters(searchParams)

  const { centers, pagination } = await listPaginatedCentersFetcher({
    ...paginationData,
    ...filters,
  })

  return (
    <div className="px-4">
      <CenterListTable
        data={centerToColumnData(centers)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
