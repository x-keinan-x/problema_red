import { z } from 'zod'

import { AdjustmentType, InventoryAdjustmentStatus } from '../enums'
import { InventoryAdjustment } from '../inventory-adjustment/inventory-adjustment.entity'
import { User } from '../user/user.entity'

export const InventoryAdjustmentGroupSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  status: z.nativeEnum(InventoryAdjustmentStatus),
  adjustmentType: z.nativeEnum(AdjustmentType),
  createdBy: z.string().uuid().nullable(),
  rejectedReason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
  inventoryAdjustments: z.lazy(() => z.array(z.instanceof(InventoryAdjustment))).nullable(),
  createdByUser: z.lazy(() => z.instanceof(User)).nullable(),
})

export class InventoryAdjustmentGroup {
  constructor(private readonly _data: z.infer<typeof InventoryAdjustmentGroupSchema>) {
    const validated = InventoryAdjustmentGroupSchema.parse(_data)
    this._data = validated
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get status() {
    return this._data.status
  }

  get adjustmentType() {
    return this._data.adjustmentType
  }

  get createdBy() {
    return this._data.createdBy
  }

  get rejectedReason() {
    return this._data.rejectedReason
  }

  get inventoryAdjustments() {
    return this._data.inventoryAdjustments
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

  get deletedAt() {
    return this._data.deletedAt
  }

  get deletedBy() {
    return this._data.deletedBy
  }

  get deletedReason() {
    return this._data.deletedReason
  }

  toObject() {
    return this._data
  }
}
