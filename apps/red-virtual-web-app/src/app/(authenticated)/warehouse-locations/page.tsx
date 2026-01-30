import WarehouseLocationsTabsWrapper from './_components/warehouse-locations-tabs-wrapper'
import { listPaginatedWarehouseLocationsHistoryFetcher } from './_fetchers/list-paginated-warehouse-locations-history.fetcher'
import { listPaginatedWarehouseLocationsFetcher } from './_fetchers/list-paginated-warehouse-locations.fetcher'
import { warehouseLocationHistoryDataToColumns } from './_utils/get-warehouse-location-history-columns'
import { warehouseLocationsDataToColumns } from './_utils/get-warehouse-locations-columns'
import {
  getWarehouseLocationsListFilters,
  WarehouseLocationsListSearchParams,
} from './_utils/get-warehouse-locations-list-filter'

export default async function WarehouseLocationsPage({
  searchParams,
}: {
  searchParams: WarehouseLocationsListSearchParams
}) {
  const { paginationData, filters } = getWarehouseLocationsListFilters(searchParams)

  const [
    { warehouseLocations, pagination: warehouseLocationsPagination },
    { warehouseInventoryItemLocationHistories, pagination: warehouseInventoryItemLocationHistoriesPagination },
  ] = await Promise.all([
    listPaginatedWarehouseLocationsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
        isActive: filters.isActive,
      },
    }),
    listPaginatedWarehouseLocationsHistoryFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      filters: {
        search: filters.searchTerm,
        from: filters.from,
        until: filters.until,
      },
    }),
  ])

  const locationsWithSublocations = warehouseLocations.map(location => ({
    locationName: location.name,
    locationId: location.id,
    sublocations: location.warehouseSublocations?.map(sublocation => ({
        sublocationName: sublocation.name,
        sublocationId: sublocation.id,
      })) ?? [],
  }))

  const dataToTable = warehouseLocationsDataToColumns(warehouseLocations)
  const dataToTableHistory = warehouseLocationHistoryDataToColumns(warehouseInventoryItemLocationHistories)

  return (
    <div className="space-y-6 px-4">
      <WarehouseLocationsTabsWrapper
        locationsWithSublocations={locationsWithSublocations}
        data={dataToTable}
        dataHistory={dataToTableHistory}
        pagination={{
          ...warehouseLocationsPagination,
          pageSize: paginationData.pageSize,
        }}
        historyPagination={{
          ...warehouseInventoryItemLocationHistoriesPagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
