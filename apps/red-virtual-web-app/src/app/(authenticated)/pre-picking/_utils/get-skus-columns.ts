import { formatDateToDDMMYYYY } from 'dates'
import { WarehouseLocationDetail } from 'domain-clean/warehouse-location/use-cases/get-warehouse-location-detail.use-case'

import { SkusColumns } from '../_components/skus-list.columns'

export const skusDataToColumns = (
  locationDetail: WarehouseLocationDetail | undefined,
): SkusColumns[] => {
  if (!locationDetail) {
    return []
  }

  return locationDetail.flatMap((item) =>
    (item.warehouseInventoryItems || []).map((inventoryItem) => {
      const divisible = Number(inventoryItem.entryDispatchGuideItem?.packaging?.divisible) || 1
      const quantity = Number(inventoryItem.quantity) || 0

      return {
        id: inventoryItem.id,
        sublocationName: item.sublocation.name ?? '-',
        productName: inventoryItem.SKU?.product?.name ?? '-',
        skuCode: inventoryItem.SKU?.code ?? '-',
        gloss: inventoryItem.SKU?.internalSkuDetail?.gloss ?? '-',
        divisible,
        quantity,
        packagings: divisible > 0 ? Math.floor(quantity / divisible) : 0,
        dueDate: inventoryItem.dueDate ? formatDateToDDMMYYYY(inventoryItem.dueDate) : '-',
      }
    }),
  )
}
