import { z } from 'zod'

import { ComplementaryGroupToProduct } from '../product/complementary-group-to-product.entity'

export const ComplementaryGroupSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int(),
  name: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable().optional(),
  deletedBy: z.string().uuid().nullable().optional(),
  deletedReason: z.string().nullable().optional(),
  // relations
  complementaryGroupToProducts: z.array(z.instanceof(ComplementaryGroupToProduct)).optional().default([]),
})

export class ComplementaryGroup {
  constructor(private readonly _data: z.infer<typeof ComplementaryGroupSchema>) {
    const validatedData = ComplementaryGroupSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get name() {
    return this._data.name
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
