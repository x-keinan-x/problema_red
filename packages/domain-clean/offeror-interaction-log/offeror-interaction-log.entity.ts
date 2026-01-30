import { InteractionType } from 'domain-clean/enums'
import { z } from 'zod'

import { Offeror } from '../offeror/offeror.entity'
import { User } from '../user/user.entity'

export const OfferorInteractionLogSchema = z.object({
  id: z.string().uuid(),
  offerorId: z.string().uuid(),
  interactionType: z.nativeEnum(InteractionType),
  interactionDate: z.string(),
  description: z.string().nullable(),
  registeredBy: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
  offeror: z.instanceof(Offeror).nullable(),
  registeredByUser: z.instanceof(User).nullable(),
})

export class OfferorInteractionLog {
  constructor(private readonly _data: z.infer<typeof OfferorInteractionLogSchema>) {
    const validatedData = OfferorInteractionLogSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorId() {
    return this._data.offerorId
  }

  get interactionType() {
    return this._data.interactionType
  }

  get interactionDate() {
    return this._data.interactionDate
  }

  get description() {
    return this._data.description
  }

  get registeredBy() {
    return this._data.registeredBy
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

  get offeror() {
    return this._data.offeror
  }

  get registeredByUser() {
    return this._data.registeredByUser
  }

  toObject() {
    return this._data
  }
}
