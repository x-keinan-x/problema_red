import { formatDateToDDMMYYYY } from 'dates'

import { PrePicking } from '../use-cases/download-pre-picking.use-case'
import { WarehouseLocationDetail } from '../use-cases/get-warehouse-location-detail.use-case';

export const getPrePickingData = (
  locationName: string,
  withdrawalDate: string,
  userName: string,
  locationDetail: WarehouseLocationDetail,
): PrePicking => {
  const skus = locationDetail.flatMap((item) =>
    (item.warehouseInventoryItems || []).map((inventoryItem) => {
      const divisible = Number(inventoryItem.entryDispatchGuideItem?.packaging?.divisible) || 1
      const quantity = Number(inventoryItem.quantity) || 0

      return {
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

  return {
    locationName,
    withdrawalDate: formatDateToDDMMYYYY(withdrawalDate),
    userName,
    skus,
  }
}
