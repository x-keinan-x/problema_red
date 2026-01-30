import { WarehouseLocationDetail } from 'domain-clean/warehouse-location/use-cases/get-warehouse-location-detail.use-case'

import { SkusColumns } from '../_components/skus-list.columns'

export const skusDataToColumns = (
  locationDetail: WarehouseLocationDetail | undefined,
): SkusColumns[] => {
  if (!locationDetail) {
    return []
  }

  return locationDetail.flatMap((item) =>
    (item.warehouseInventoryItems || []).map((inventoryItem) => ({
      id: inventoryItem.id,
      sublocationName: item.sublocation.name,
      sublocationId: item.sublocation.id,
      offerorName:
        inventoryItem.entryDispatchGuideItem?.entryDispatchGuide?.offeror?.name ?? '-',
      skuCode: inventoryItem.SKU?.code ?? '-',
      gloss: inventoryItem.SKU?.internalSkuDetail?.gloss ?? '-',
      certificateGloss: inventoryItem.SKU?.internalSkuDetail?.certificateGloss ?? '-',
    })),
  )
}
