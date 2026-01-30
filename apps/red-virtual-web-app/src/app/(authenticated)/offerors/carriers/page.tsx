import CarrierTripListTable from './_components/carrier-trip-list.table'
import { listPaginatedCarrierTripsFetcher } from './_fetchers/list-paginated-carrier-trips.fetcher'
import { getCarrierListFilters, CarrierSearchParams } from './_utils/get-carrier-list-filter'

export default async function CarriersTripsDataTable({
  searchParams,
}: {
  searchParams: CarrierSearchParams
}) {
  const { paginationData, filters } = getCarrierListFilters(searchParams)

  const { carrierTrips, pagination } = await listPaginatedCarrierTripsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    from: filters.from,
    until: filters.until,
    type: filters.type,
    scheduledTime: filters.scheduledTime,
  })

  const data = carrierTrips.map((carrierTrip) => {
    return {
      id: carrierTrip.id,
      carrierId: carrierTrip.carrierId,
      carrierName: carrierTrip.carrier?.name,
      offerorName: carrierTrip.carrier?.offeror?.name,
      offerorStoreName: carrierTrip.scheduledStoreEntry?.offerorStore?.name,
      quantity: carrierTrip.quantity,
      charge: carrierTrip.charge,
      detail: carrierTrip.detail,
      type: carrierTrip.type,
      dueDate: carrierTrip.dueDate,
      scheduledStoreEntryId: carrierTrip.scheduledStoreEntryId,
      scheduledDate: carrierTrip.scheduledStoreEntry?.scheduledDate,
      scheduledTime: carrierTrip.scheduledStoreEntry?.scheduledTime,
    }
  })

  return (
    <div className="px-4">
      <CarrierTripListTable
        data={data}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
