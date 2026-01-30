import { z } from 'zod'

import { InternalSkuDetail } from '../internal-sku/internal-sku-detail.entity'
import { Seal } from './seal.entity'

export const SealToInternalSkuSchema = z.object({
  id: z.string().uuid(),
  sealId: z.string().uuid(),
  internalSkuDetailId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  seal: z.lazy(() => z.instanceof(Seal)).optional(),
  internalSkuDetail: z.lazy(() => z.instanceof(InternalSkuDetail)).optional(),
})

export class SealToInternalSkuDetail {
  constructor(private readonly _data: z.infer<typeof SealToInternalSkuSchema>) {
    const validatedData = SealToInternalSkuSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get sealId() {
    return this._data.sealId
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

  get seal() {
    return this._data.seal
  }

  get internalSkuDetail() {
    return this._data.internalSkuDetail
  }

  toObject() {
    return this._data
  }
}
