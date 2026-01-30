import { z } from 'zod'

import { InternalSku } from '../internal-sku/internal-sku.entity'

export const DonationBoxItemSchema = z.object({
  id: z.string().uuid(),
  donationBoxId: z.string().uuid(),
  internalSkuId: z.string().uuid(),
  quantity: z.number().int().nonnegative(),
  unitPrice: z.number(),
  expirationDate: z.string().nullable(),
  offerorSkuCode: z.string(),
  hasPendingSKUIntegration: z.boolean(),
  hasRecoveryRateExemption: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable().optional(),
  deletedBy: z.string().uuid().nullable().optional(),
  deletedReason: z.string().nullable().optional(),
  internalSku: z.instanceof(InternalSku).nullable(),
})

export type DonationBoxItemWithRelations = z.infer<typeof DonationBoxItemSchema>

export class DonationBoxItem {
  constructor(private readonly _data: z.infer<typeof DonationBoxItemSchema>) {
    const validatedData = DonationBoxItemSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get donationBoxId() {
    return this._data.donationBoxId
  }

  get internalSkuId() {
    return this._data.internalSkuId
  }

  get internalSku() {
    return this._data.internalSku
  }

  get quantity() {
    return this._data.quantity
  }

  get unitPrice() {
    return this._data.unitPrice
  }

  get expirationDate() {
    return this._data.expirationDate
  }

  get offerorSkuCode() {
    return this._data.offerorSkuCode
  }

  get hasPendingSKUIntegration() {
    return this._data.hasPendingSKUIntegration
  }

  get hasRecoveryRateExemption() {
    return this._data.hasRecoveryRateExemption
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
