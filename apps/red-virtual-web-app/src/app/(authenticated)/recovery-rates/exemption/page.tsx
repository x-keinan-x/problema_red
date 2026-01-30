import {
  getRecoveryRateListFilters,
  RecoveryRateSearchParams,
} from '../_utils/get-recovery-rate-list-filter'
import RecoveryRateExemptionListTable from './_components/recovery-rate-exemption.table'
import {
  listPaginatedEntryRecoveryRateExemptionRequestFetcher,
} from './_fetchers/list-paginated-entry-recovery-rate-exemption-request.fetcher'
import {
  listPaginatedExitRecoveryRateExemptionRequestFetcher
} from './_fetchers/list-paginated-exit-recovery-rate-exemption-request.fetcher'
import { getEntryRecoveryRateExemptionColumns } from './_utils/get-entry-recovery-rate-exemption-columns'
import { getExitRecoveryRateExemptionColumns } from './_utils/get-exit-recovery-rate-exemption-columns'

export default async function RecoveryRatesExemptionPage({
  searchParams,
}: {
  searchParams: RecoveryRateSearchParams
}) {
  const { paginationData, filters } = getRecoveryRateListFilters(searchParams)

  const { entryRecoveryRateExemptionRequests, pagination: entryRecoveryRateExemptionRequestPagination } =
    await listPaginatedEntryRecoveryRateExemptionRequestFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
      },
    })

  const {
    exitRecoveryRateExemptionRequests,
    pagination: exitRecoveryRateExemptionRequestPagination
  } = await listPaginatedExitRecoveryRateExemptionRequestFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    filters: {
      search: filters.searchTerm,
    },
  })

  const entryRecoveryRateExemptionRequestsDataToTable = getEntryRecoveryRateExemptionColumns(entryRecoveryRateExemptionRequests)
  const exitRecoveryRateExemptionRequestsDataToTable = getExitRecoveryRateExemptionColumns(exitRecoveryRateExemptionRequests)

  return (
    <div className="space-y-6 px-4">
      <RecoveryRateExemptionListTable
        entryRecoveryRateExemptionRequestsDataToTable={entryRecoveryRateExemptionRequestsDataToTable}
        entryRecoveryRateExemptionRequestsPagination={{
          ...entryRecoveryRateExemptionRequestPagination,
          pageSize: paginationData.pageSize,
        }}
        exitRecoveryRateExemptionRequestsDataToTable={exitRecoveryRateExemptionRequestsDataToTable}
        exitRecoveryRateExemptionRequestsPagination={{
          ...exitRecoveryRateExemptionRequestPagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
