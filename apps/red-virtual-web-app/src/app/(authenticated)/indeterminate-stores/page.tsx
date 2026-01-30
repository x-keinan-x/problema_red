import { OfferorStoreStatus } from 'domain-clean/enums'

import IndeterminateStoreListTable from './_components/indeterminate-store-list.table'
import { listOfferorsWithIndeterminedStoresFetcher } from './_fetchers/list-offerors-with-undetermined-stores.fetcher'
import { listPaginatedOfferorStoresFetcher } from './_fetchers/list-paginated-offeror-stores.fecher'
import {
  getOfferorStoreListFilters,
  OfferorStoreSearchParams,
} from './_utils/get-offeror-store-list-filter'

export default async function IndeterminateStoresDataTable({
  searchParams,
}: {
  searchParams: OfferorStoreSearchParams
}) {
  const { paginationData, filters } = getOfferorStoreListFilters(searchParams)

  const offerors = await listOfferorsWithIndeterminedStoresFetcher()

  const { offerorStores, pagination } = await listPaginatedOfferorStoresFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: [OfferorStoreStatus.INDETERMINATE],
    offerorsList: filters.offerorsList,
  })

  const data = offerorStores.map((offerorStore) => {
    return {
      id: offerorStore.id,
      name: offerorStore.name ?? '-',
      internalCode: offerorStore.internalCode ?? 0,
      offerorName: offerorStore.offeror?.name ?? '-',
      indeterminateReason: offerorStore.indeterminateReason ?? '-',
      offerorId: offerorStore.offerorId,
    }
  })

  return (
    <div className="px-4">
      <IndeterminateStoreListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        offerorsData={offerors}
      />
    </div>
  )
}
