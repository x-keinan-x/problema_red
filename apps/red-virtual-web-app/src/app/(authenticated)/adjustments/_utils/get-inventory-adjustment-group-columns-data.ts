import { format } from 'date-fns'
import { InventoryAdjustmentGroup } from 'domain-clean/inventory-adjustment-group/inventory-adjustment-group.entity'

import { InventoryAdjustmentGroupColumns } from '../_components/inventory-adjustment-groups-list.columns'

export const getInventoryAdjustmentGroupColumnsData = (
  inventoryAdjustmentGroups: InventoryAdjustmentGroup[],
): InventoryAdjustmentGroupColumns[] => {
  return inventoryAdjustmentGroups.map((adjustment) => {
    const formattedDate = adjustment.createdAt ? format(adjustment.createdAt, 'dd/MM/yyyy') : '-'

    return {
      id: adjustment.id,
      displayId: adjustment.displayId ?? '-',
      createdAt: formattedDate,
      createdBy: adjustment.createdByUser?.fullName ?? '-',
      status: adjustment.status,
      quantity: 0,
    }
  })
}
