import { z } from 'zod'

import { DonationBoxItem } from '../donation-box-item/donation-box-item.entity'
import { DonationBoxStatus, DonationCorrelativeType } from '../enums'
import { OfferorStore } from '../offeror-store/offeror-store.entity'

export const DonationBoxSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  donationCorrelativeId: z.string().uuid().nullable(),
  offerorStoreId: z.string().uuid().nullable(),
  type: z.nativeEnum(DonationCorrelativeType).nullable(),
  internalBoxNumber: z.number().int().nonnegative().nullable(),
  weight: z.number().int().nonnegative().default(0),
  status: z.nativeEnum(DonationBoxStatus),
  pickupNotes: z.string().nullable(),
  pickupSchedule: z.string().nullable(),
  hasUndeterminedOfferorStore: z.boolean(),
  hasUndeterminedItems: z.boolean(),
  ownCorrelative: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  donationBoxItems: z
    .array(z.lazy(() => z.instanceof(DonationBoxItem)))
    .optional()
    .default([]),
  offerorStore: z
    .lazy(() => z.instanceof(OfferorStore))
    .nullable()
    .optional(),
})

export type DonationBoxWithRelations = z.infer<typeof DonationBoxSchema>

export class DonationBox {
  constructor(private readonly _data: z.infer<typeof DonationBoxSchema>) {
    const validatedData = DonationBoxSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get donationCorrelativeId() {
    return this._data.donationCorrelativeId
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
  }

  get type() {
    return this._data.type
  }

  get internalBoxNumber() {
    return this._data.internalBoxNumber
  }

  get weight() {
    return this._data.weight
  }

  get status() {
    return this._data.status
  }

  get pickupNotes() {
    return this._data.pickupNotes
  }

  get pickupSchedule() {
    return this._data.pickupSchedule
  }

  get hasUndeterminedOfferorStore() {
    return this._data.hasUndeterminedOfferorStore
  }

  get hasUndeterminedItems() {
    return this._data.hasUndeterminedItems
  }

  get ownCorrelative() {
    return this._data.ownCorrelative
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get donationBoxItems() {
    return this._data.donationBoxItems
  }

  toObject() {
    return this._data
  }
}
