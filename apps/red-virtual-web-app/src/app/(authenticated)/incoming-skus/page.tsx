import { IncomingSkuStatus } from 'domain-clean/enums'

import IncomingSkuListTable from './_components/incoming-sku-list.table'
import { listPaginatedIncomingSkusFetcher } from './_fetchers/list-paginated-undetermined-incoming-skus.fetcher'
import {
  getIncomingSkuListFilters,
  IncomingSkuSearchParams,
} from './_utils/get-incoming-sku-list-filter'
import { mapIncomingSkusToColumnData } from './_utils/map-incoming-skus-to-column-data'

export default async function IncomingSkuDataTable({
  searchParams,
}: {
  searchParams: IncomingSkuSearchParams
}) {
  const { paginationData, filters } = getIncomingSkuListFilters(searchParams)

  const { incomingSkus, pagination } = await listPaginatedIncomingSkusFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: IncomingSkuStatus.UNDETERMINED,
  })

  return (
    <div className="px-4">
      <IncomingSkuListTable
        data={mapIncomingSkusToColumnData(incomingSkus)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
