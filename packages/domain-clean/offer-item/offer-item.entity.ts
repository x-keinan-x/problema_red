import { z } from 'zod'

import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'

export const OfferItemSchema = z.object({
  id: z.string().uuid(),
  warehouseInventoryItemId: z.string().uuid(),
  offerId: z.string().uuid(),
  quantity: z.number().int(),
  isAssigned: z.boolean(),
  assignedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  warehouseInventoryItem: z.instanceof(WarehouseInventoryItem).nullable(),
})

export type OfferItemWithRelations = z.infer<typeof OfferItemSchema>

export class OfferItem {
  constructor(private readonly _data: z.infer<typeof OfferItemSchema>) {
    const validatedData = OfferItemSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get warehouseInventoryItemId() {
    return this._data.warehouseInventoryItemId
  }

  get offerId() {
    return this._data.offerId
  }

  get quantity() {
    return this._data.quantity
  }

  get isAssigned() {
    return this._data.isAssigned
  }

  get assignedAt() {
    return this._data.assignedAt
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get warehouseInventoryItem() {
    return this._data.warehouseInventoryItem
  }

  toObject() {
    return this._data
  }
}
