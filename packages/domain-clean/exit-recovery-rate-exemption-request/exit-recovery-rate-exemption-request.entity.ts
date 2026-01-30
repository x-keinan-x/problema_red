import { z } from 'zod'

import { RecoveryRateExemptionRequestStatus } from '../enums'
import { ExitDispatchGuide } from '../exit-dispatch-guide/exit-dispatch-guide.entity'
import { User } from '../user/user.entity'

export const ExitRecoveryRateExemptionRequestSchema = z.object({
  id: z.string().uuid(),
  createdBy: z.string().uuid().nullable(),
  status: z.nativeEnum(RecoveryRateExemptionRequestStatus),
  exitDispatchGuideId: z.string().uuid().nullable(),
  reason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  createdByUser: z.instanceof(User).nullable(),
  exitDispatchGuide: z.instanceof(ExitDispatchGuide).nullable(),
})

export class ExitRecoveryRateExemptionRequest {
  constructor(private readonly _data: z.infer<typeof ExitRecoveryRateExemptionRequestSchema>) {
    const validatedData = ExitRecoveryRateExemptionRequestSchema.parse(_data)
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

  get exitDispatchGuideId() {
    return this._data.exitDispatchGuideId
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  get exitDispatchGuide() {
    return this._data.exitDispatchGuide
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

  toObject() {
    return this._data
  }
}

export type ExitRecoveryRateExemptionRequestWithRelations = ExitRecoveryRateExemptionRequest & {
  createdByUser?: User | null
  exitDispatchGuide?: ExitDispatchGuide | null
}
