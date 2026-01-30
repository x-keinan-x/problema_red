import { z } from 'zod'

import { AdjustmentType } from '../enums'
import { InventoryAdjustmentReason } from '../inventory-adjustment-reason/inventory-adjustment-reason.entity'
import { RequiresSelectionItem } from '../requires-selection-item/requires-selection-item.entity'

export const RequiresSelectionItemAdjustmentSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  inventoryAdjustmentReasonId: z.string().uuid(),
  quantity: z.number().int(),
  adjustmentType: z.nativeEnum(AdjustmentType),
  observation: z.string().nullable(),
  createdBy: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
  inventoryAdjustmentReason: z.lazy(() => z.instanceof(InventoryAdjustmentReason)).nullable(),
  requiresSelectionItem: z.lazy(() => z.instanceof(RequiresSelectionItem)).nullable(),
})

export class RequiresSelectionItemAdjustment {
  constructor(private readonly _data: z.infer<typeof RequiresSelectionItemAdjustmentSchema>) {
    const validated = RequiresSelectionItemAdjustmentSchema.parse(_data)
    this._data = validated
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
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

  get observation() {
    return this._data.observation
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

  get inventoryAdjustmentReason() {
    return this._data.inventoryAdjustmentReason
  }

  get requiresSelectionItem() {
    return this._data.requiresSelectionItem
  }

  toObject() {
    return this._data
  }
}

export type RequiresSelectionItemAdjustmentPlain = z.infer<
  typeof RequiresSelectionItemAdjustmentSchema
>
