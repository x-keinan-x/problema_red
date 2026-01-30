import { WarehouseLocationsColumns } from '../_components/warehouse-locations-list.columns'
import { WarehouseLocationWithCounts } from '../_fetchers/list-paginated-warehouse-locations.fetcher'

export const warehouseLocationsDataToColumns = (
  warehouseLocations: WarehouseLocationWithCounts[],
): WarehouseLocationsColumns[] => {
  const dataToTable = warehouseLocations.map((location) => {
    return {
      id: location.id,
      name: location.name,
      abbreviation: location.abbreviation,
      isActive: location.isActive,
      sublocationsCount: location.sublocationsCount,
      inventoryItemsCount: location.inventoryItemsCount,
    }
  })

  return dataToTable
}
