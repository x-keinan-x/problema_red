import { HistoryAction } from 'domain-clean/enums'
import { z } from 'zod'

import { Product } from '../product/product.entity'
import { User } from '../user/user.entity'

export const ProductHistorySchema = z.object({
  id: z.string().uuid(),
  productId: z.string().uuid(),
  fieldChanged: z.string(),
  previousValue: z.string().nullable(),
  newValue: z.string().nullable(),
  action: z.nativeEnum(HistoryAction),
  createdBy: z.string().uuid(),
  createdAt: z.string(),
  note: z.string().nullable(),
  product: z.instanceof(Product).nullable(),
  createdByUser: z.instanceof(User).nullable(),
})

export class ProductHistory {
  constructor(private readonly _data: z.infer<typeof ProductHistorySchema>) {
    const validatedData = ProductHistorySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get productId() {
    return this._data.productId
  }

  get fieldChanged() {
    return this._data.fieldChanged
  }

  get previousValue() {
    return this._data.previousValue
  }

  get newValue() {
    return this._data.newValue
  }

  get action() {
    return this._data.action
  }

  get createdBy() {
    return this._data.createdBy
  }

  get createdAt() {
    return this._data.createdAt
  }

  get note() {
    return this._data.note
  }

  get product() {
    return this._data.product
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  toObject() {
    return this._data
  }
}
