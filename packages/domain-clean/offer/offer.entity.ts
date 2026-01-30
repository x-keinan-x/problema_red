import { z } from 'zod'

import { OfferStatus, OfferType } from '../enums'
import { OfferItem } from '../offer-item/offer-item.entity'
import { User } from '../user/user.entity'

export const OfferSchema = z.object({
  id: z.string().uuid(),
  status: z.nativeEnum(OfferStatus).nullable(),
  type: z.nativeEnum(OfferType).nullable(),
  acceptedAt: z.string().nullable(),
  pickedUpAt: z.string().nullable(),
  cancelledAt: z.string().nullable(),
  acceptedBy: z.string().uuid().nullable(),
  observations: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  user: z.instanceof(User).nullable(),
  offerItems: z.array(z.instanceof(OfferItem)).nullable(),
})

export type OfferWithRelations = z.infer<typeof OfferSchema>

export class Offer {
  constructor(private readonly _data: z.infer<typeof OfferSchema>) {
    const validatedData = OfferSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get status() {
    return this._data.status
  }

  get type() {
    return this._data.type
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

  get itemsCount() {
    return this._data.offerItems?.length ?? 0
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get user() {
    return this._data.user
  }

  get offerItems() {
    return this._data.offerItems
  }

  toObject() {
    return this._data
  }
}
