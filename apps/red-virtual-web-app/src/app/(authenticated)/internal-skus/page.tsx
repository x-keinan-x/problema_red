import InternalSkuListTable from './_components/internal-sku-list.table'
import { listPaginatedInternalSkusFetcher } from './_fetchers/list-paginated-internal-skus.fetcher'
import {
  getInternalSkuListFilters,
  InternalSkuSearchParams,
} from './_utils/get-internal-sku-list-filter'
import { mapInternalSkuToColumnsData } from './_utils/map-internal-sku-to-columns-data'

export default async function EntryDispatchGuidesPage({
  searchParams,
}: {
  searchParams: InternalSkuSearchParams
}) {
  const { paginationData, filters } = getInternalSkuListFilters(searchParams)

  const { internalSkus, pagination } = await listPaginatedInternalSkusFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
  })

  const data = mapInternalSkuToColumnsData(internalSkus)

  return (
    <div className="space-y-6 px-4">
      <InternalSkuListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
