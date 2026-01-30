import { z } from 'zod'

import { Center } from '../center/center.entity'
import { DonationCorrelative } from '../donation-correlative/donation-correlative.entity'
import { RDTOfferStatus } from '../enums'

export const RDTOfferSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  donationCorrelativeId: z.string().uuid(),
  status: z.nativeEnum(RDTOfferStatus).nullable(),
  acceptedAt: z.string().nullable(),
  pickedUpAt: z.string().nullable(),
  cancelledAt: z.string().nullable(),
  acceptedBy: z.string().uuid().nullable(),
  observations: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  center: z.instanceof(Center).nullable(),
})

export type RDTOfferWithRelations = z.infer<typeof RDTOfferSchema>

export class RDTOffer {
  private readonly _data: z.infer<typeof RDTOfferSchema> & {
    donationCorrelative?: DonationCorrelative | null
  }

  constructor(
    data: z.infer<typeof RDTOfferSchema> & {
      donationCorrelative?: DonationCorrelative | null
    },
  ) {
    const validatedData = RDTOfferSchema.parse(data)
    this._data = {
      ...validatedData,
      donationCorrelative: data.donationCorrelative,
    }
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get donationCorrelativeId() {
    return this._data.donationCorrelativeId
  }

  get status() {
    return this._data.status
  }

  get acceptedAt() {
    return this._data.acceptedAt
  }

  get pickedUpAt() {
    return this._data.pickedUpAt
  }

  get cancelledAt() {
    return this._data.cancelledAt
  }

  get acceptedBy() {
    return this._data.acceptedBy
  }

  get observations() {
    return this._data.observations
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get center() {
    return this._data.center
  }

  get donationCorrelative() {
    return this._data.donationCorrelative
  }

  toObject() {
    return this._data
  }
}
