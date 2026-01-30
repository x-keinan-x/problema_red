import {
  InternalSku,
  InternalSkuDetail,
  WarehouseInventoryItem,
  Product,
  EntryDispatchGuideItem,
  EntryDispatchGuide,
  Offeror,
  ItemsGroup,
  Packaging,
} from 'database/schema'
import { formatDateToDDMMYYYY } from 'dates'

import { distributionChannelTranslation } from '../../../../translations/enums/distribution-channel'

export type WarehouseInventoryItemWithRelations = WarehouseInventoryItem & {
  SKU?: InternalSku & {
    internalSkuDetail?: InternalSkuDetail
    product?: Product
  }
  entryDispatchGuideItem?: EntryDispatchGuideItem & {
    entryDispatchGuide?: EntryDispatchGuide & {
      offeror?: Offeror
    }
    itemsGroup?: ItemsGroup
    packaging?: Packaging
  }
}

const DEFAULT_DIVISIBLE = 0

export const warehouseInventoryDataMapper = (warehouseInventoryItem: WarehouseInventoryItemWithRelations) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { SKU, entryDispatchGuideItem, ...rest } = warehouseInventoryItem
  
  return {
    ...rest,
    productName: warehouseInventoryItem.SKU?.product?.name ?? '-',
    skuGloss: warehouseInventoryItem.SKU?.internalSkuDetail?.gloss ?? '-',
    internalSkuCode: warehouseInventoryItem.SKU?.code ?? '-',
    offerorName: warehouseInventoryItem.entryDispatchGuideItem?.entryDispatchGuide?.offeror?.legalName ?? '-',
    divisible: warehouseInventoryItem.entryDispatchGuideItem?.packaging?.divisible ?? DEFAULT_DIVISIBLE,
    pallet: warehouseInventoryItem.entryDispatchGuideItem?.itemsGroup?.name ?? '-',
    dueDate: warehouseInventoryItem.dueDate ? formatDateToDDMMYYYY(warehouseInventoryItem.dueDate) : '-',
    exitChannel: warehouseInventoryItem.exitChannel ? distributionChannelTranslation[warehouseInventoryItem.exitChannel] : '-',
    guideNumber: warehouseInventoryItem.entryDispatchGuideItem?.entryDispatchGuide?.guideNumber ?? '-',
    hasRecoveryRateExemption: warehouseInventoryItem.hasRecoveryRateExemption ? 'Sí' : 'No',
  }
}
