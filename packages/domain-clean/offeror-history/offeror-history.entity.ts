import { HistoryAction } from 'domain-clean/enums'
import { z } from 'zod'

import { Offeror } from '../offeror/offeror.entity'
import { User } from '../user/user.entity'

export const OfferorHistorySchema = z.object({
  id: z.string().uuid(),
  offerorId: z.string().uuid(),
  fieldChanged: z.string(),
  previousValue: z.string().nullable(),
  newValue: z.string().nullable(),
  action: z.nativeEnum(HistoryAction),
  createdBy: z.string().uuid(),
  createdAt: z.string(),
  note: z.string().nullable(),
  offeror: z.instanceof(Offeror).nullable(),
  createdByUser: z.instanceof(User).nullable(),
})

export class OfferorHistory {
  constructor(private readonly _data: z.infer<typeof OfferorHistorySchema>) {
    const validatedData = OfferorHistorySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorId() {
    return this._data.offerorId
  }

  get fieldChanged() {
    return this._data.fieldChanged
  }

  get previousValue() {
    return this._data.previousValue
  }

  get newValue() {
    return this._data.newValue
  }

  get action() {
    return this._data.action
  }

  get createdBy() {
    return this._data.createdBy
  }

  get createdAt() {
    return this._data.createdAt
  }

  get note() {
    return this._data.note
  }

  get offeror() {
    return this._data.offeror
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  toObject() {
    return this._data
  }
}
