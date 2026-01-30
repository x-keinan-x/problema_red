import { z } from 'zod'

import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'
import { WarehouseLocation } from '../warehouse-location/warehouse-location.entity'

export const WarehouseSublocationSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  abbreviation: z.string(),
  isActive: z.boolean(),
  warehouseLocationId: z.string().uuid(),
  warehouseLocation: z.instanceof(WarehouseLocation).nullable(),
  warehouseInventoryItems: z.lazy((): z.ZodType<WarehouseInventoryItem[]> => z.array(z.instanceof(WarehouseInventoryItem))).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export type WarehouseSublocationWithRelations = z.infer<typeof WarehouseSublocationSchema>

export class WarehouseSublocation {
  constructor(private readonly _data: z.infer<typeof WarehouseSublocationSchema>) {
    const validatedData = WarehouseSublocationSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get warehouseLocationId() {
    return this._data.warehouseLocationId
  }

  get warehouseLocation() {
    return this._data.warehouseLocation
  }

  get warehouseInventoryItems() {
    return this._data.warehouseInventoryItems
  }

  get name() {
    return this._data.name
  }

  get abbreviation() {
    return this._data.abbreviation
  }

  get isActive() {
    return this._data.isActive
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
