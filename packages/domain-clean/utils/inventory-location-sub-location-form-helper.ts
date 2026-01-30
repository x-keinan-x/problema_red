import { inventorySubLocationTranslation, inventoryLocationTranslation } from 'translations/enums'

import { InventoryLocation, InventorySubLocation } from '../enums'
import { getInventorySubLocationsByLocation } from '../enums/inventory-location-sub-location-matcher'

export interface InventoryLocationOption {
  value: InventoryLocation
  label: string
}

export interface InventorySubLocationOption {
  value: InventorySubLocation
  label: string
}

export const getInventoryLocationOptions = (): InventoryLocationOption[] => {
  return Object.values(InventoryLocation)
    .map((inventoryLocation) => ({
      value: inventoryLocation,
      label: inventoryLocationTranslation[inventoryLocation],
    }))
    .sort((a, b) => a.label.localeCompare(b.label))
}

export const getInventorySubLocationOptionsByInventoryLocation = (
  inventoryLocation: InventoryLocation,
): InventorySubLocationOption[] => {
  const inventorySubLocations = getInventorySubLocationsByLocation(inventoryLocation)

  return inventorySubLocations.map((inventorySubLocation) => ({
    value: inventorySubLocation,
    label: inventorySubLocationTranslation[inventorySubLocation],
  }))
}
