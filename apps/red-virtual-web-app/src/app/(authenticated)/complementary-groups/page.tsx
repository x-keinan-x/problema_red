import ComplementaryGroupListTable from './_components/complementary-group-list.table'
import { listPaginatedComplementaryGroupsFetcher } from './_fetchers/list-paginated-complementary-groups.fetcher'
import { getComplementaryGroupColumns } from './_utils/get-complementary-group-columns'
import {
  ComplementaryGroupSearchParams,
  getComplementaryGroupListFilters,
} from './_utils/get-complementary-group-list-filter'

export default async function ComplementaryGroupsPage({
  searchParams,
}: {
  searchParams: ComplementaryGroupSearchParams
}) {
  const { paginationData, filters } = getComplementaryGroupListFilters(searchParams)

  const { complementaryGroups, pagination } = await listPaginatedComplementaryGroupsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
  })

  const data = getComplementaryGroupColumns(complementaryGroups)

  return (
    <div className="space-y-6 px-4">
      <ComplementaryGroupListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
