import { InventoryLocation } from 'domain-clean/enums'

export const inventoryLocationTranslation: Record<InventoryLocation, string> = {
  [InventoryLocation.WAREHOUSE_1]: 'Bodega 1',
  [InventoryLocation.WAREHOUSE_2]: 'Bodega 2',
  [InventoryLocation.FREEZER_3]: 'Refrigerador 3',
}
