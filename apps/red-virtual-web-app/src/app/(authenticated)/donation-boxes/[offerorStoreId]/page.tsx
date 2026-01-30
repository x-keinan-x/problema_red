import DonationBoxListTable from './_components/donation-box-list.table'
import { getOfferorStoreByIdFetcher } from './_fetchers/get-offeror-store-by-id.fetcher'
import { listPaginatedDonationBoxesByOfferorStoreIdFetcher } from './_fetchers/list-paginated-donation-boxes-by-offeror-store-id.fetcher'
import { getDonationBoxColumns } from './_utils/get-donation-box-columns'
import {
  DonationBoxSearchParams,
  getDonationBoxListFilters,
} from './_utils/get-donation-box-filter'

export default async function EditSocialOrganizationPage({
  params,
  searchParams,
}: {
  params: { offerorStoreId: string }
  searchParams: DonationBoxSearchParams
}) {
  const offerorStore = await getOfferorStoreByIdFetcher(params.offerorStoreId)

  const { paginationData, filters } = getDonationBoxListFilters(searchParams)

  const { donationBoxes, pagination } = await listPaginatedDonationBoxesByOfferorStoreIdFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    filters: {
      search: filters.searchTerm,
      offerorStoreId: params.offerorStoreId,
    },
  })

  const data = getDonationBoxColumns(donationBoxes)

  return (
    <div className="space-y-6 px-4">
      <DonationBoxListTable
        offerorId={offerorStore?.offerorId ?? ''}
        offerorStoreId={params.offerorStoreId}
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
