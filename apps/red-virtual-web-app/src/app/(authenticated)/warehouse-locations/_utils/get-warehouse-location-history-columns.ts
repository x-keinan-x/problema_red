import { formatDateTimeLocal } from 'dates'
import { WarehouseInventoryItemLocationHistoryWithRelations } from 'domain-clean/warehouse-inventory-item-location-history/warehouse-inventory-item-location-history.entity'

import { WarehouseLocationHistoryColumns } from '../_components/warehouse-location-history-list.columns'

export const warehouseLocationHistoryDataToColumns = (
  warehouseLocationHistories: WarehouseInventoryItemLocationHistoryWithRelations[],
): WarehouseLocationHistoryColumns[] => {
  const dataToTable = warehouseLocationHistories.map((locationHistory) => {
    return {
      id: locationHistory.id,
      skuCode: locationHistory.warehouseInventoryItem?.SKU?.code ?? '',
      gloss: locationHistory.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss ?? '',
      createdAt: formatDateTimeLocal(locationHistory.createdAt),
      fromLocationName: `${locationHistory.fromLocation?.name ?? ''} - ${locationHistory.fromSublocation?.name ?? ''}`,
      toLocationName: `${locationHistory.toLocation?.name ?? ''} - ${locationHistory.warehouseInventoryItem?.warehouseSublocation?.name ?? ''}`,
      createdByUserName: locationHistory.createdByUser?.fullName ?? '',
    }
  })

  return dataToTable
}
