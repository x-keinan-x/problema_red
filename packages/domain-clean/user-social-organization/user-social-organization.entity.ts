import { z } from 'zod'

import { SocialOrganization } from '../social-organization/social-organization.entity'
import { User } from '../user/user.entity'

export const UserSocialOrganizationSchema = z.object({
  userId: z.string().uuid(),
  socialOrganizationId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  user: z.lazy((): z.ZodType<User> => z.instanceof(User)).nullable(),
  socialOrganization: z.lazy((): z.ZodType<SocialOrganization> => z.instanceof(SocialOrganization)).nullable(),
})

export type UserSocialOrganizationData = z.infer<typeof UserSocialOrganizationSchema>

export class UserSocialOrganization {
  constructor(private readonly _data: z.infer<typeof UserSocialOrganizationSchema>) {
    const validatedData = UserSocialOrganizationSchema.parse(_data)
    this._data = validatedData
  }

  get userId() {
    return this._data.userId
  }

  get socialOrganizationId() {
    return this._data.socialOrganizationId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get socialOrganization() {
    return this._data.socialOrganization
  }

  get user() {
    return this._data.user
  }

  toObject() {
    return this._data
  }
}

export const CreateUserSocialOrganizationSchema = UserSocialOrganizationSchema.omit({
  createdAt: true,
  updatedAt: true,
})
