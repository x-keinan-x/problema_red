import { z } from 'zod'

import { RequiresSelectionItemStatus } from '../enums'
import { InternalSku } from '../internal-sku/internal-sku.entity'

export const RequiresSelectionItemSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  entryDispatchGuideId: z.string().uuid(),
  internalSkuId: z.string().uuid(),
  unitPrice: z.number(),
  offerorSkuCode: z.string().nullable(),
  quantity: z.number().int().nonnegative(),
  selectedAmount: z.number().int().nonnegative(),
  expirationDate: z.string(),
  isValid: z.boolean(),
  status: z.nativeEnum(RequiresSelectionItemStatus),
  processStartDatetime: z.string().nullable(),
  processFinishDatetime: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  internalSku: z.lazy(() => z.instanceof(InternalSku)).nullable(),
})

export class RequiresSelectionItem {
  constructor(private readonly _data: z.infer<typeof RequiresSelectionItemSchema>) {
    const validatedData = RequiresSelectionItemSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get unitPrice() {
    return this._data.unitPrice
  }

  get offerorSkuCode() {
    return this._data.offerorSkuCode
  }

  get quantity() {
    return this._data.quantity
  }

  get selectedAmount() {
    return this._data.selectedAmount
  }

  get expirationDate() {
    return this._data.expirationDate
  }

  get isValid() {
    return this._data.isValid
  }

  get processStartDatetime() {
    return this._data.processStartDatetime
  }

  get processFinishDatetime() {
    return this._data.processFinishDatetime
  }

  get status() {
    return this._data.status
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

  get isDeleted() {
    return this._data.deletedAt !== null
  }

  get internalSku() {
    return this._data.internalSku
  }

  toObject() {
    return this._data
  }
}

export type RequiresSelectionItemData = InstanceType<typeof RequiresSelectionItem>

export type RequiresSelectionItemPlain = z.infer<typeof RequiresSelectionItemSchema>
