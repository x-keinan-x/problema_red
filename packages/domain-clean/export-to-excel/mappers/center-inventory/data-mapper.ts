import { CenterInventoryItem, Center, InternalSku, InternalSkuDetail, WarehouseInventoryItem } from 'database/schema'

export type CenterInventoryItemWithRelations = CenterInventoryItem & {
  center?: Center
  warehouseInventoryItem?: WarehouseInventoryItem & {
    SKU?: InternalSku & {
      internalSkuDetail?: InternalSkuDetail
    }
  }
}

export const centerInventoryDataMapper = (centerInventoryItem: CenterInventoryItemWithRelations) => {
  return {
    ...centerInventoryItem,
    isAssigned: centerInventoryItem.isAssigned ? 'Sí' : 'No',
    center: centerInventoryItem.center?.name || '-',
    warehouseInventoryItem: centerInventoryItem.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss || '-',
    warehouseInventoryItemId: centerInventoryItem.warehouseInventoryItem?.SKUId || '-',
  }
}
