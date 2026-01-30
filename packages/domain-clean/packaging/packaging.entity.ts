import { z } from 'zod'

import { PackagingUnitMeasure } from '../enums'

export const PackagingSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  unitMeasure: z.nativeEnum(PackagingUnitMeasure),
  description: z.string(),
  quantity: z.number().int().nonnegative(),
  divisible: z.number(),
  isActive: z.boolean(),
  internalSkuDetailId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class Packaging {
  constructor(private readonly _data: z.infer<typeof PackagingSchema>) {
    const validatedData = PackagingSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get unitMeasure() {
    return this._data.unitMeasure
  }

  get description() {
    return this._data.description
  }

  get quantity() {
    return this._data.quantity
  }

  get divisible() {
    return this._data.divisible
  }

  get isActive() {
    return this._data.isActive
  }

  get internalSkuDetailId() {
    return this._data.internalSkuDetailId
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

export type PackagingData = InstanceType<typeof Packaging>
