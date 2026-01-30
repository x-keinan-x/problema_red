import { z, ZodType } from 'zod'

import { Product } from './product.entity'

// Tipado explícito estilo family.entity.ts
type ComplementaryGroupToProductData = {
  id: string
  complementaryGroupId: string
  productId: string
  createdAt: string
  updatedAt: string
  deletedAt?: string | null
  deletedBy?: string | null
  deletedReason?: string | null
  product?: Product
}

export type ComplementaryGroupToProductWithRelations = z.infer<typeof ComplementaryGroupToProductSchema>

export const ComplementaryGroupToProductSchema: ZodType<ComplementaryGroupToProductData> = z.object({
  id: z.string().uuid(),
  complementaryGroupId: z.string().uuid(),
  productId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable().optional(),
  deletedBy: z.string().uuid().nullable().optional(),
  deletedReason: z.string().nullable().optional(),
  product: z.lazy(() => z.instanceof(Product)).optional(),
})

export class ComplementaryGroupToProduct {
  constructor(private readonly _data: ComplementaryGroupToProductData) {
    const validatedData = ComplementaryGroupToProductSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get complementaryGroupId() {
    return this._data.complementaryGroupId
  }

  get productId() {
    return this._data.productId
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


