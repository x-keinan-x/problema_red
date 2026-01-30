import SealListTable from './_components/seal-list.table'
import { listPaginatedSealsFetcher } from './_fetchers/list-paginated-seals.fetcher'
import { getSealColumns } from './_utils/get-seal-columns'
import { getSealListFilters, SealSearchParams } from './_utils/get-seal-list-filter'

export default async function SealsDataTable({ searchParams }: { searchParams: SealSearchParams }) {
  const { paginationData, filters } = getSealListFilters(searchParams)

  const { seals, pagination } = await listPaginatedSealsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    isActive: true,
    includeCount: true,
  })

  const data = getSealColumns(seals)

  return (
    <div className="space-y-6 px-4">
      <SealListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
