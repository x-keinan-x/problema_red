import { WarehouseLocationDetail } from 'domain-clean/warehouse-location/use-cases/get-warehouse-location-detail.use-case'

import { SublocationsColumns } from '../_components/sublocations-list.columns'

export const sublocationsDataToColumns = (
  locationDetail: WarehouseLocationDetail | undefined,
): SublocationsColumns[] => {
  if (!locationDetail) {
    return []
  }

  return locationDetail.map((item) => ({
    id: item.sublocation.id,
    name: item.sublocation.name,
    abbreviation: item.sublocation.abbreviation,
    isActive: item.sublocation.isActive,
    inventoryItemsCount: item.warehouseInventoryItems?.length ?? 0,
  }))
}
