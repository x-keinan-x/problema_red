import { z } from 'zod'

import { HistoryAction } from '../enums'
import { SocialOrganizationRequest } from '../social-organization-request/social-organization-request.entity'
import { User } from '../user/user.entity'

export const SocialOrganizationRequestHistorySchema = z.object({
  id: z.string().uuid(),
  socialOrganizationRequestId: z.string().uuid(),
  fieldChanged: z.string(),
  previousValue: z.string().nullable(),
  newValue: z.string().nullable(),
  action: z.nativeEnum(HistoryAction),
  createdBy: z.string().uuid().nullable(),
  createdAt: z.string(),
  note: z.string().nullable(),
  socialOrganizationRequest: z.instanceof(SocialOrganizationRequest).nullable().optional(),
  createdByUser: z.instanceof(User).nullable().optional(),
})

export class SocialOrganizationRequestHistory {
  constructor(private readonly _data: z.infer<typeof SocialOrganizationRequestHistorySchema>) {
    const validatedData = SocialOrganizationRequestHistorySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get socialOrganizationRequestId() {
    return this._data.socialOrganizationRequestId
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

  get socialOrganizationRequest() {
    return this._data.socialOrganizationRequest
  }

  get createdByUser() {
    return this._data.createdByUser
  }

  get createdByUserName() {
    return this._data.createdByUser?.fullName
  }

  toObject() {
    return this._data
  }
}
