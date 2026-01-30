import { z } from 'zod'

import { SubstituteGroupToProduct } from '../product/substitute-group-to-product.entity'

export const SubstituteGroupSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int(),
  name: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable().optional(),
  deletedBy: z.string().uuid().nullable().optional(),
  deletedReason: z.string().nullable().optional(),
  // relations
  substituteGroupToProducts: z.array(z.instanceof(SubstituteGroupToProduct)).optional().default([]),
})

export class SubstituteGroup {
  constructor(private readonly _data: z.infer<typeof SubstituteGroupSchema>) {
    const validatedData = SubstituteGroupSchema.parse(_data)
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
