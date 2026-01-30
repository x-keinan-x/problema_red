import { z } from 'zod'

import { PendingDonationBoxItemStatus } from '../enums'
import { IncomingSku } from '../incoming-sku/incoming-sku.entity'

export const PendingDonationBoxItemSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  offerorSkuCode: z.string(),
  incomingSkuId: z.string().uuid(),
  donationBoxId: z.string().uuid(),
  quantity: z.number().int().nonnegative(),
  unitPrice: z.number(),
  status: z.nativeEnum(PendingDonationBoxItemStatus),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  incomingSku: z.lazy(() => z.instanceof(IncomingSku)).nullable(),
})

export class PendingDonationBoxItem {
  constructor(private readonly _data: z.infer<typeof PendingDonationBoxItemSchema>) {
    const validatedData = PendingDonationBoxItemSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get offerorSkuCode() {
    return this._data.offerorSkuCode
  }

  get incomingSkuId() {
    return this._data.incomingSkuId
  }

  get donationBoxId() {
    return this._data.donationBoxId
  }

  get quantity() {
    return this._data.quantity
  }

  get unitPrice() {
    return this._data.unitPrice
  }

  get status() {
    return this._data.status
  }

  get incomingSku() {
    return this._data.incomingSku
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

export type PendingDonationBoxItemData = InstanceType<typeof PendingDonationBoxItem>
