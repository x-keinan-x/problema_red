import { z } from 'zod'

import { EntryDispatchGuide } from '../entry-dispatch-guide/entry-dispatch-guide.entity'
import { RecoveryRateExemptionRequestStatus } from '../enums'
import { User } from '../user/user.entity'

export const EntryRecoveryRateExemptionRequestSchema = z.object({
  id: z.string().uuid(),
  createdBy: z.string().uuid().nullable(),
  status: z.nativeEnum(RecoveryRateExemptionRequestStatus),
  entryDispatchGuideId: z.string().uuid().nullable(),
  reason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  createdByUser: z.instanceof(User).nullable(),
  entryDispatchGuide: z.instanceof(EntryDispatchGuide).nullable(),
})

export class EntryRecoveryRateExemptionRequest {
  constructor(private readonly _data: z.infer<typeof EntryRecoveryRateExemptionRequestSchema>) {
    const validatedData = EntryRecoveryRateExemptionRequestSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get createdBy() {
    return this._data.createdBy
  }

  get status() {
    return this._data.status
  }

  get entryDispatchGuideId() {
    return this._data.entryDispatchGuideId
  }
  
  get reason() {
    return this._data.reason
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  get entryDispatchGuide() {
    return this._data.entryDispatchGuide
  }

  toObject() {
    return this._data
  }
}

export type EntryRecoveryRateExemptionRequestWithRelations = EntryRecoveryRateExemptionRequest & {
  createdByUser?: User | null
  entryDispatchGuide?: EntryDispatchGuide | null
}
