import { formatDateToDDMMYYYY, isDateExpired } from 'dates'
import { WarehouseInventoryItem } from 'domain-clean/warehouse-inventory-item/warehouse-inventory-item.entity'

import { InventoryItemsColumns } from '../_components/inventory-items-list.columns'

export const inventoryItemsDataToColumns = (
  inventoryItems: WarehouseInventoryItem[],
): InventoryItemsColumns[] => {
  const dataToTable = inventoryItems.map((item) => {
    return {
      id: item.id,
      productName: item.SKU?.product?.name ?? '-',
      guideNumber: String(item.entryDispatchGuideItem?.entryDispatchGuide?.guideNumber) ?? '-',
      packagingLabel: item.entryDispatchGuideItem?.packaging?.description ?? '-',
      skuGloss: item.SKU?.internalSkuDetail?.gloss ?? '-',
      internalSkuCode: item.entryDispatchGuideItem?.internalSku?.code ?? '-',
      offerorName: item.entryDispatchGuideItem?.entryDispatchGuide?.offeror?.legalName ?? '-',
      dueDate: formatDateToDDMMYYYY(item.dueDate),
      divisible: item.entryDispatchGuideItem?.packaging?.divisible ?? 0,
      pallet: item.entryDispatchGuideItem?.itemsGroup?.name ?? '-',
      // TODO: Implement the logic to get the weight
      weight: 0,
      isExpired: item.dueDate ? isDateExpired(item.dueDate) : true,
      quantity: item.quantity ?? 0,
      assignedQuantity: item.assignedQuantity ?? 0,
      reservedQuantity: item.reservedQuantity ?? 0,
      availableQuantity: item.availableQuantity ?? 0,
    }
  })

  return dataToTable
}
