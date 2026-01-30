import RecoveryRateListTable from './_components/recovery-rate.table'
import { listPaginatedInternalSkuWithProductFamilyFetcher } from './_fetchers/list-paginated-internal-sku-with-product-family.fetcher'
import { internalSkuDataToColumns } from './_utils/get-recovery-rate-columns'
import {
  getRecoveryRateListFilters,
  RecoveryRateSearchParams,
} from './_utils/get-recovery-rate-list-filter'

export default async function RecoveryRatesDataTable({
  searchParams,
}: {
  searchParams: RecoveryRateSearchParams
}) {
  const { paginationData, filters } = getRecoveryRateListFilters(searchParams)

  const { internalSkuWithRelations, pagination } =
    await listPaginatedInternalSkuWithProductFamilyFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
      },
    })

  const dataToTable = internalSkuDataToColumns(internalSkuWithRelations)

  return (
    <div className="space-y-6 px-4">
      <RecoveryRateListTable
        data={dataToTable}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
