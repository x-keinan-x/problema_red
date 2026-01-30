import FamiliesListTable from './_components/family-list.table'
import { FamilyStats } from './_components/family-stats'
import { getFamiliesStatsFetcher } from './_fetchers/get-families-stats.fetcher'
import { listPaginatedFamiliesFetcher } from './_fetchers/list-paginated-families.fetcher'
import { getFamilyColumns } from './_utils/get-family-columns'
import { getFamilyListFilters, FamilySearchParams } from './_utils/get-family-list-filter'

export default async function FamiliesPage({
  searchParams,
}: {
  searchParams: FamilySearchParams
}) {
  const { paginationData, filters } = getFamilyListFilters(searchParams)

  const [{ families, pagination }, stats] = await Promise.all([
    listPaginatedFamiliesFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      search: filters.searchTerm,
      familyType: filters.familyType,
      assignmentModel: filters.assignmentModel,
      payrollQuestion: filters.payrollQuestion,
      requiresSize: filters.requiresSize,
      gender: filters.gender,
    }),
    getFamiliesStatsFetcher(),
  ])

  const data = getFamilyColumns(families)

  return (
    <div className="space-y-6 px-4">
      <FamiliesListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
      <FamilyStats stats={stats} />
    </div>
  )
}


