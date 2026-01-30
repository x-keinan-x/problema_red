import SubstituteGroupListTable from './_components/substitute-group-list.table'
import { listPaginatedSubstituteGroupsFetcher } from './_fetchers/list-paginated-substitute-groups.fetcher'
import { getSubstituteGroupColumns } from './_utils/get-substitute-group-columns'
import { getSubstituteGroupListFilters, SubstituteGroupSearchParams } from './_utils/get-substitute-group-list-filter'

export default async function SubstituteGroupsPage({
  searchParams,
}: {
  searchParams: SubstituteGroupSearchParams
}) {
  const { paginationData, filters } = getSubstituteGroupListFilters(searchParams)

  const { substituteGroups, pagination } = await listPaginatedSubstituteGroupsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
  })

  const data = getSubstituteGroupColumns(substituteGroups)

  return (
    <div className="space-y-6 px-4">
      <SubstituteGroupListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
