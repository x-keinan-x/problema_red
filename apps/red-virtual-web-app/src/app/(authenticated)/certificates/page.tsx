import CertificatesListTable from './_components/certificates-list.table'
import { listPaginatedCertificatesFetcher } from './_fetchers/list-paginated-certificates.fetcher'
import {
  CertificatesSearchParams,
  getCertificatesListFilters,
} from './_utils/get-certificates-list-filter'
import { getCertificatesRowData } from './_utils/get-certificates-row-data'

export default async function CertificatesPage({
  searchParams,
}: {
  searchParams: CertificatesSearchParams
}) {
  const { paginationData, filters } = getCertificatesListFilters(searchParams)

  const { offerorCertificates, pagination } = await listPaginatedCertificatesFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    from: filters.from,
    until: filters.until,
  })

  const data = getCertificatesRowData(offerorCertificates)

  return (
    <div className="space-y-6 px-4">
      <CertificatesListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
