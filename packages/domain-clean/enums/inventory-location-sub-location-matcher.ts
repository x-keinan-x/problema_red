import { InventoryLocation } from './inventory-location'
import { InventorySubLocation } from './inventory-sub-location'

export const inventoryLocationSubLocationMapper: Record<InventoryLocation, InventorySubLocation[]> =
  {
    [InventoryLocation.WAREHOUSE_1]: [
      InventorySubLocation.COLD_STORAGE,
      InventorySubLocation.DRY_1,
      InventorySubLocation.FREEZER_1,
    ],

    [InventoryLocation.WAREHOUSE_2]: [InventorySubLocation.DRY_2, InventorySubLocation.FREEZER_2],

    [InventoryLocation.FREEZER_3]: [],
  }

export const getInventorySubLocationsByLocation = (
  inventoryLocation: InventoryLocation,
): InventorySubLocation[] => {
  return inventoryLocationSubLocationMapper[inventoryLocation]
}
