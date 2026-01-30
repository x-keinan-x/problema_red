import { WarehouseInventoryItemStatus } from 'domain-clean/enums'

export const warehouseInventoryItemStatusTranslation: Record<WarehouseInventoryItemStatus, string> =
  {
    [WarehouseInventoryItemStatus.DRAFT]: 'En borrador',
    [WarehouseInventoryItemStatus.ACTIVE]: 'Activo',
    [WarehouseInventoryItemStatus.INACTIVE]: 'Inactivo',
  }
