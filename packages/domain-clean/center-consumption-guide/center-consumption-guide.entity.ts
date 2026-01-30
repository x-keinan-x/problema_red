import { z } from 'zod'

import { Center } from '../center/center.entity'
import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'

export const CenterConsumptionGuideSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  warehouseInventoryItemId: z.string().uuid(),
  consumptionDate: z.string().nullable(),
  dueDate: z.string().nullable(),
  discount: z.number().int(),
  createdAt: z.string(),
  updatedAt: z.string(),
  center: z.instanceof(Center).nullable(),
  warehouseInventoryItem: z.instanceof(WarehouseInventoryItem).nullable(),
})

export type CenterConsumptionGuideWithRelations = z.infer<typeof CenterConsumptionGuideSchema>

export class CenterConsumptionGuide {
  constructor(private readonly _data: z.infer<typeof CenterConsumptionGuideSchema>) {
    const validatedData = CenterConsumptionGuideSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get warehouseInventoryItemId() {
    return this._data.warehouseInventoryItemId
  }

  get consumptionDate() {
    return this._data.consumptionDate
  }

  get dueDate() {
    return this._data.dueDate
  }

  get discount() {
    return this._data.discount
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
