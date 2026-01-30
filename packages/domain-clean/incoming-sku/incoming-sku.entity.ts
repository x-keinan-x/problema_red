import { z } from 'zod'

import { IncomingSkuStatus } from '../enums'
import { Offeror } from '../offeror/offeror.entity'

export const IncomingSkuSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  offerorId: z.string().uuid(),
  offerorSkuCode: z.string(),
  skuGloss: z.string().nullable(),
  skuBrand: z.string().nullable(),
  unitPrice: z.number().nullable(),
  quantity: z.number().nullable(),
  status: z.nativeEnum(IncomingSkuStatus),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  offeror: z.lazy(() => z.instanceof(Offeror)).nullable(),
})

export class IncomingSku {
  constructor(private readonly _data: z.infer<typeof IncomingSkuSchema>) {
    const validatedData = IncomingSkuSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get offerorId() {
    return this._data.offerorId
  }

  get offerorSkuCode() {
    return this._data.offerorSkuCode
  }

  get skuGloss() {
    return this._data.skuGloss
  }

  get skuBrand() {
    return this._data.skuBrand
  }

  get unitPrice() {
    return this._data.unitPrice
  }

  get quantity() {
    return this._data.quantity
  }

  get status() {
    return this._data.status
  }

  get offeror() {
    return this._data.offeror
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

export type IncomingSkuData = InstanceType<typeof IncomingSku>
