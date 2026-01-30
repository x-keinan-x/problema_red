import { PrePickingColumns } from '../_components/pre-picking-list.columns'
import { WarehouseLocationWithCounts } from '../../warehouse-locations/_fetchers/list-paginated-warehouse-locations.fetcher'

export const getPrePickingColumns = (
  prePicking: WarehouseLocationWithCounts[],
): PrePickingColumns[] => {
  return prePicking
    .filter((location) => (location.inventoryItemsCount ?? 0) > 0)
    .map((location) => {
      return {
        id: location.id,
        locationName: location.name,
        skusCount: location.inventoryItemsCount ?? 0,
      }
    })
}
