import { z } from 'zod'

import { Center } from '../center/center.entity'
import { Offer } from '../offer/offer.entity'

export const SimulationOfferSchema = z.object({
  id: z.string().uuid(),
  simulationId: z.string().uuid(),
  offerId: z.string().uuid(),
  centerId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  center: z.lazy(() => z.instanceof(Center)).nullable(),
  offer: z.lazy(() => z.instanceof(Offer)).nullable(),
})

export class SimulationOffer {
  constructor(private readonly _data: z.infer<typeof SimulationOfferSchema>) {
    const validatedData = SimulationOfferSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get simulationId() {
    return this._data.simulationId
  }

  get offerId() {
    return this._data.offerId
  }

  get centerId() {
    return this._data.centerId
  }

  get center() {
    return this._data.center
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get offer() {
    return this._data.offer
  }

  toObject() {
    return this._data
  }
}
