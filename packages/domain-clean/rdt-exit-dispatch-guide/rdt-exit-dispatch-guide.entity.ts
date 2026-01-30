import { z } from 'zod'

import { ExitDispatchGuide } from '../exit-dispatch-guide/exit-dispatch-guide.entity'
import { RDTOffer } from '../rdt-offer/rdt-offer.entity'

export const RDTExitDispatchGuideSchema = z.object({
  id: z.string().uuid(),
  rdtOfferId: z.string().uuid().nullable(),
  exitDispatchGuideId: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  rdtOffer: z.instanceof(RDTOffer).nullable(),
  exitDispatchGuide: z.instanceof(ExitDispatchGuide).nullable(),
})

export class RDTExitDispatchGuide {
  constructor(private readonly _data: z.infer<typeof RDTExitDispatchGuideSchema>) {
    const validatedData = RDTExitDispatchGuideSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get rdtOfferId() {
    return this._data.rdtOfferId
  }

  get exitDispatchGuideId() {
    return this._data.exitDispatchGuideId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get rdtOffer() {
    return this._data.rdtOffer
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
