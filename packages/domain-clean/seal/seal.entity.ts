import { z } from 'zod'

import { SealToInternalSkuDetail } from './seal-to-internal-sku.entity'

export const SealSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  gloss: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export const SealWithRelationsSchema: z.ZodType<
  z.infer<typeof SealSchema> & {
    sealToInternalSkuDetails?: SealToInternalSkuDetail[]
    sealToInternalSkuCount?: number
  }
> = SealSchema.extend({
  sealToInternalSkuDetails: z.array(z.lazy(() => z.instanceof(SealToInternalSkuDetail))).optional(),
  sealToInternalSkuCount: z.number().optional(),
})

export class Seal {
  constructor(private readonly _data: z.infer<typeof SealWithRelationsSchema>) {
    this._data = SealWithRelationsSchema.parse(_data)
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get gloss() {
    return this._data.gloss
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

  get sealToInternalSkuDetails() {
    return this._data.sealToInternalSkuDetails
  }

  get sealToInternalSkuCount() {
    return this._data.sealToInternalSkuCount
  }

  toObject() {
    return this._data
  }
}
