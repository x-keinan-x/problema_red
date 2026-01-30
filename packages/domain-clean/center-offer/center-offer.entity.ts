import { z } from 'zod'

import { CenterSupplyRequest } from '../center-supply-request/center-supply-request.entity'
import { DistributionChannel } from '../enums'
import { Offer } from '../offer/offer.entity'

export const CenterOfferSchema = z.object({
  id: z.string().uuid(),
  centerSupplyRequestId: z.string().uuid().nullable(),
  offerId: z.string().uuid(),
  channel: z.nativeEnum(DistributionChannel).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  centerSupplyRequest: z.instanceof(CenterSupplyRequest).nullable(),
  offer: z.instanceof(Offer).nullable(),
})

export type CenterOfferWithRelations = z.infer<typeof CenterOfferSchema>

export class CenterOffer {
  constructor(private readonly _data: z.infer<typeof CenterOfferSchema>) {
    const validatedData = CenterOfferSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerSupplyRequestId() {
    return this._data.centerSupplyRequestId
  }

  get offerId() {
    return this._data.offerId
  }

  get channel() {
    return this._data.channel
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get centerSupplyRequest() {
    return this._data.centerSupplyRequest
  }

  get offer() {
    return this._data.offer
  }

  toObject() {
    return this._data
  }
}
