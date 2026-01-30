import { z } from 'zod'

import { Offeror } from '../offeror/offeror.entity'
import { User } from '../user/user.entity'

export const UserOfferorSchema = z.object({
  userId: z.string().uuid(),
  offerorId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  user: z.lazy((): z.ZodType<User> => z.instanceof(User)).nullable(),
  offeror: z.lazy((): z.ZodType<Offeror> => z.instanceof(Offeror)).nullable(),
})

export type UserOfferorData = z.infer<typeof UserOfferorSchema>

export class UserOfferor {
  constructor(private readonly _data: z.infer<typeof UserOfferorSchema>) {
    const validatedData = UserOfferorSchema.parse(_data)
    this._data = validatedData
  }

  get userId() {
    return this._data.userId
  }

  get offerorId() {
    return this._data.offerorId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get offeror() {
    return this._data.offeror
  }

  get user() {
    return this._data.user
  }

  toObject() {
    return this._data
  }
}

export const CreateUserOfferorSchema = UserOfferorSchema.omit({
  createdAt: true,
  updatedAt: true,
})
