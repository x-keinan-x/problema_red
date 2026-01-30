import { z } from 'zod'

import { User } from '../user/user.entity'
import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'
import { WarehouseLocation } from '../warehouse-location/warehouse-location.entity'
import { WarehouseSublocation } from '../warehouse-sublocation/warehouse-sublocation.entity'

export const WarehouseInventoryItemLocationHistorySchema = z.object({
  id: z.string().uuid(),
  warehouseInventoryItemId: z.string().uuid(),
  warehouseInventoryItem: z.instanceof(WarehouseInventoryItem).nullable(),
  fromLocationId: z.string().uuid(),
  fromLocation: z.instanceof(WarehouseLocation).nullable(),
  fromSublocationId: z.string().uuid(),
  fromSublocation: z.instanceof(WarehouseSublocation).nullable(),
  toLocationId: z.string().uuid(),
  toLocation: z.instanceof(WarehouseLocation).nullable(),
  createdBy: z.string().uuid(),
  createdByUser: z.instanceof(User).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type WarehouseInventoryItemLocationHistoryWithRelations = z.infer<typeof WarehouseInventoryItemLocationHistorySchema>

export class WarehouseInventoryItemLocationHistory {
  constructor(private readonly _data: z.infer<typeof WarehouseInventoryItemLocationHistorySchema>) {
    const validatedData = WarehouseInventoryItemLocationHistorySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get warehouseInventoryItemId() {
    return this._data.warehouseInventoryItemId
  }

  get warehouseInventoryItem() {
    return this._data.warehouseInventoryItem
  }

  get fromLocationId() {
    return this._data.fromLocationId
  }

  get fromLocation() {
    return this._data.fromLocation
  }

  get fromSublocationId() {
    return this._data.fromSublocationId
  }

  get fromSublocation() {
    return this._data.fromSublocation
  }

  get toLocationId() {
    return this._data.toLocationId
  }

  get toLocation() {
    return this._data.toLocation
  }

  get createdBy() {
    return this._data.createdBy
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return this._data
  }
}
