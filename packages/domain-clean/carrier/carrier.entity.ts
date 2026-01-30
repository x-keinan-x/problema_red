import { z } from 'zod'

import { Offeror } from '../offeror/offeror.entity'

export const CarrierSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  rut: z.string().nullable(),
  phone: z.string().nullable(),
  offerorId: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export type CarrierWithRelations = z.infer<typeof CarrierSchema>

export class Carrier {
  private readonly _data: z.infer<typeof CarrierSchema> & {
    offeror?: Offeror | null
  }

  constructor(
    data: z.infer<typeof CarrierSchema> & {
      offeror?: Offeror | null
    },
  ) {
    const validatedData = CarrierSchema.parse(data)
    this._data = { ...validatedData, offeror: data.offeror }
  }

  get id() {
    return this._data.id
  }

  get name() {
    return this._data.name
  }

  get rut() {
    return this._data.rut
  }

  get phone() {
    return this._data.phone
  }

  get offerorId() {
    return this._data.offerorId
  }

  get offeror() {
    return this._data.offeror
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
