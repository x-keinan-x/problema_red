import RecursiveModelListTable from './_components/recursive-model-list.table'
import { listPaginatedRecursiveModelsFetcher } from './_fetchers/list-paginated-recursive-models.fetcher'
import {
  getRecursiveModelListFilters,
  RecursiveModelSearchParams,
} from './_utils/get-recursive-model-list-filter'
import { recursiveModelDataToColumns } from './_utils/recursive-model-to-column'

export default async function RecursiveModelDataTable({
  searchParams,
}: {
  searchParams: RecursiveModelSearchParams
}) {
  const { paginationData, filters } = getRecursiveModelListFilters(searchParams)

  const { recursiveModels, pagination } = await listPaginatedRecursiveModelsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    filters: {
      search: filters.searchTerm,
    },
  })

  const dataToTable = recursiveModelDataToColumns(recursiveModels)

  return (
    <div className="space-y-6 px-4">
      <RecursiveModelListTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
