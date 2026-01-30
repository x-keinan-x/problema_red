import { z } from 'zod'

import { Center } from '../center/center.entity'
import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'

export const CenterInventoryItemSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  centerSupplyRequestId: z.string().uuid().nullable(),
  warehouseInventoryItemId: z.string().uuid(),
  dueDate: z.string().nullable(),
  deliveryDate: z.string().nullable(),
  stock: z.number().int(),
  daysCovered: z.number().int(),
  isAssigned: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  warehouseInventoryItem: z.instanceof(WarehouseInventoryItem).nullable(),
})

export class CenterInventoryItem {
  private readonly _data: z.infer<typeof CenterInventoryItemSchema> & {
    center?: Center | null
  }

  constructor(
    data: z.infer<typeof CenterInventoryItemSchema> & {
      center?: Center | null
    },
  ) {
    const validatedData = CenterInventoryItemSchema.parse(data)
    this._data = {
      ...validatedData,
      center: data.center,
    }
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get centerSupplyRequestId() {
    return this._data.centerSupplyRequestId
  }

  get warehouseInventoryItemId() {
    return this._data.warehouseInventoryItemId
  }

  get dueDate() {
    return this._data.dueDate
  }

  get deliveryDate() {
    return this._data.deliveryDate
  }

  get stock() {
    return this._data.stock
  }

  get daysCovered() {
    return this._data.daysCovered
  }

  get isAssigned() {
    return this._data.isAssigned
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get center() {
    return this._data.center
  }

  get warehouseInventoryItem() {
    return this._data.warehouseInventoryItem
  }

  toObject() {
    return this._data
  }
}
