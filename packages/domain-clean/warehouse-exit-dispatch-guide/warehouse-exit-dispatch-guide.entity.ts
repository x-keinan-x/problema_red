import { z } from 'zod'

import { ExitDispatchGuide } from '../exit-dispatch-guide/exit-dispatch-guide.entity'
import { Offer } from '../offer/offer.entity'

export const WarehouseExitDispatchGuideSchema = z.object({
  id: z.string().uuid(),
  offerId: z.string().uuid().nullable(),
  exitDispatchGuideId: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  offer: z.instanceof(Offer).nullable(),
  exitDispatchGuide: z.instanceof(ExitDispatchGuide).nullable(),
})

export class WarehouseExitDispatchGuide {
  constructor(private readonly _data: z.infer<typeof WarehouseExitDispatchGuideSchema>) {
    const validatedData = WarehouseExitDispatchGuideSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerId() {
    return this._data.offerId
  }

  get exitDispatchGuideId() {
    return this._data.exitDispatchGuideId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get offer() {
    return this._data.offer
  }

  get exitDispatchGuide() {
    return this._data.exitDispatchGuide
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return this._data
  }
}
