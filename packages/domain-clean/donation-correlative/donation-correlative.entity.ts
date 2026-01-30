import { z } from 'zod'

import { DonationBox } from '../donation-box/donation-box.entity'
import { DonationCorrelativeStatus, DonationCorrelativeType } from '../enums'
import { OfferorStore } from '../offeror-store/offeror-store.entity'
import { RDTOffer } from '../rdt-offer/rdt-offer.entity'

export const DonationCorrelativeSchema = z.object({
  id: z.string().uuid(),
  offerorStoreId: z.string().uuid().nullable(),
  status: z.nativeEnum(DonationCorrelativeStatus).nullable(),
  type: z.nativeEnum(DonationCorrelativeType).nullable(),
  retrievalDate: z.string().nullable(),
  retrievalTime: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  offerorStore: z.instanceof(OfferorStore).nullable(),
  rdtOffer: z.instanceof(RDTOffer).nullable(),
  donationBoxes: z.array(z.lazy(() => z.instanceof(DonationBox))).optional().default([]),
})

export type DonationCorrelativeWithRelations = z.infer<typeof DonationCorrelativeSchema>

export class DonationCorrelative {
  constructor(private readonly _data: z.infer<typeof DonationCorrelativeSchema>) {
    const validatedData = DonationCorrelativeSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
  }

  get status() {
    return this._data.status
  }

  get retrievalDate() {
    return this._data.retrievalDate
  }

  get retrievalTime() {
    return this._data.retrievalTime
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get offerorStore() {
    return this._data.offerorStore
  }

  get totalWeight() {
    return this._data.donationBoxes.reduce((acc, box) => acc + (box.weight || 0), 0)
  }

  get rdtOffer() {
    return this._data.rdtOffer
  }

  get type() {
    return this._data.type
  }

  get donationBoxes() {
    return this._data.donationBoxes
  }

  toObject() {
    return this._data
  }
}
