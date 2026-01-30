import { z } from 'zod'

import { AdjustmentType } from '../enums'

export const InventoryAdjustmentReasonSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  label: z.string(),
  adjustmentType: z.nativeEnum(AdjustmentType),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
})

export class InventoryAdjustmentReason {
  constructor(private readonly _data: z.infer<typeof InventoryAdjustmentReasonSchema>) {
    const validated = InventoryAdjustmentReasonSchema.parse(_data)
    this._data = validated
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get label() {
    return this._data.label
  }

  get adjustmentType() {
    return this._data.adjustmentType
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

export type InventoryAdjustmentReasonPlain = z.infer<typeof InventoryAdjustmentReasonSchema>
