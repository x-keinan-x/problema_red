import { z } from 'zod'

import { AdjustmentType, InventoryAdjustmentStatus } from '../enums'
import { InventoryAdjustmentReason } from '../inventory-adjustment-reason/inventory-adjustment-reason.entity'
import { User } from '../user/user.entity'
import { WarehouseInventoryItem } from '../warehouse-inventory-item/warehouse-inventory-item.entity'

export const InventoryAdjustmentSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  warehouseInventoryItemId: z.string().uuid(),
  inventoryAdjustmentReasonId: z.string().uuid(),
  quantity: z.number().int(),
  adjustmentType: z.nativeEnum(AdjustmentType),
  status: z.nativeEnum(InventoryAdjustmentStatus),
  observation: z.string().nullable(),
  rejectedReason: z.string().nullable(),
  createdBy: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
  warehouseInventoryItem: z.lazy(() => z.instanceof(WarehouseInventoryItem)).nullable(),
  inventoryAdjustmentReason: z.lazy(() => z.instanceof(InventoryAdjustmentReason)).nullable(),
  createdByUser: z.lazy(() => z.instanceof(User)).nullable(),
})

export class InventoryAdjustment {
  constructor(private readonly _data: z.infer<typeof InventoryAdjustmentSchema>) {
    const validated = InventoryAdjustmentSchema.parse(_data)
    this._data = validated
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get warehouseInventoryItemId() {
    return this._data.warehouseInventoryItemId
  }

  get inventoryAdjustmentReasonId() {
    return this._data.inventoryAdjustmentReasonId
  }

  get quantity() {
    return this._data.quantity
  }

  get adjustmentType() {
    return this._data.adjustmentType
  }

  get status() {
    return this._data.status
  }

  get createdBy() {
    return this._data.createdBy
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get deletedAt() {
    return this._data.deletedAt
  }

  get deletedBy() {
    return this._data.deletedBy
  }

  get deletedReason() {
    return this._data.deletedReason
  }

  get warehouseInventoryItem() {
    return this._data.warehouseInventoryItem
  }

  get inventoryAdjustmentReason() {
    return this._data.inventoryAdjustmentReason
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  toObject() {
    return this._data
  }
}

export type InventoryAdjustmentPlain = z.infer<typeof InventoryAdjustmentSchema>
