import { InventorySubLocation } from 'domain-clean/enums'

export const inventorySubLocationTranslation: Record<InventorySubLocation, string> = {
  [InventorySubLocation.DRY_1]: 'Seco 1',
  [InventorySubLocation.DRY_2]: 'Seco 2',
  [InventorySubLocation.COLD_STORAGE]: 'Almacenamiento frio',
  [InventorySubLocation.FREEZER_1]: 'Refrigerador 1',
  [InventorySubLocation.FREEZER_2]: 'Refrigerador 2',
}
