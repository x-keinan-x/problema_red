import { z } from 'zod'

import { InternalSku } from '../internal-sku/internal-sku.entity'
import { Offeror } from '../offeror/offeror.entity'

export const OfferorSkuSchema = z.object({
  id: z.string().uuid(),
  offerorId: z.string().uuid(),
  internalSkuId: z.string().uuid(),
  code: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  internalSku: z.lazy(() => z.instanceof(InternalSku)).nullable(),
  offeror: z.lazy(() => z.instanceof(Offeror)).nullable(),
})

export class OfferorSku {
  constructor(private readonly _data: z.infer<typeof OfferorSkuSchema>) {
    const validatedData = OfferorSkuSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorId() {
    return this._data.offerorId
  }

  get internalSkuId() {
    return this._data.internalSkuId
  }

  get internalSku() {
    return this._data.internalSku
  }

  get offeror() {
    return this._data.offeror
  }

  get code() {
    return this._data.code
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

export type OfferorSkuData = InstanceType<typeof OfferorSku>
