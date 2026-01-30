import { InventoryAdjustmentStatus } from 'domain-clean/enums'

export const inventoryAdjustmentStatusTranslation: Record<InventoryAdjustmentStatus, string> = {
  [InventoryAdjustmentStatus.PENDING_VALIDATION]: 'Pendiente de validación',
  [InventoryAdjustmentStatus.VALIDATED]: 'Validado',
  [InventoryAdjustmentStatus.REJECTED]: 'Rechazado',
}
