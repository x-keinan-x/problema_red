import { InventoryAdjustmentPlain } from 'domain-clean/inventory-adjustment/inventory-adjustment.entity'

import { InventoryAdjustmentColumns } from '../_components/inventory-adjustments-list.columns'

export const getInventoryAdjustmentColumnsData = (
  inventoryAdjustment: InventoryAdjustmentPlain[],
): InventoryAdjustmentColumns[] => {
  return inventoryAdjustment.map((adjustment) => {
    return {
      id: adjustment.id,
      displayId: adjustment.displayId ?? '-',
      quantity: adjustment.quantity,
      reason: adjustment.inventoryAdjustmentReason?.label ?? '-',
    }
  })
}
