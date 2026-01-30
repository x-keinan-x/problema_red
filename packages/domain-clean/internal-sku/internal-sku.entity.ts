import { z } from 'zod'

import { Priority, ClothingSize } from '../enums'
import { Product } from '../product/product.entity'
import { InternalSkuDetail } from './internal-sku-detail.entity'

export const InternalSkuSchema = z.object({
  id: z.string().uuid(),
  productId: z.string().uuid(),
  code: z.string().nullable(),
  priority: z.nativeEnum(Priority),
  recoveryRate: z.number().min(1).nullable(),
  recoveryRateDeletedReason: z.string().nullable(),
  size: z.nativeEnum(ClothingSize).nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  internalSkuDetail: z
    .lazy((): z.ZodType<InternalSkuDetail> => z.instanceof(InternalSkuDetail))
    .nullable(),
  product: z.lazy((): z.ZodType<Product> => z.instanceof(Product)).nullable(),
})

export class InternalSku {
  constructor(private readonly _data: z.infer<typeof InternalSkuSchema>) {
    const validatedData = InternalSkuSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get productId() {
    return this._data.productId
  }

  get code() {
    return this._data.code
  }

  get priority() {
    return this._data.priority
  }

  get recoveryRate() {
    return this._data.recoveryRate
  }

  get recoveryRateDeletedReason() {
    return this._data.recoveryRateDeletedReason
  }

  get size() {
    return this._data.size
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

  get internalSkuDetail() {
    return this._data.internalSkuDetail
  }

  get product() {
    return this._data.product
  }

  toObject() {
    return this._data
  }
}

export type InternalSkuData = InstanceType<typeof InternalSku>

export type InternalSkuPlain = z.infer<typeof InternalSkuSchema>
