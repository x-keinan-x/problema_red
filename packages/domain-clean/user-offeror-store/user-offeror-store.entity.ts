import { z } from 'zod'

import { OfferorStore } from '../offeror-store/offeror-store.entity'
import { User } from '../user/user.entity'

export const UserOfferorStoreSchema = z.object({
  userId: z.string().uuid(),
  offerorStoreId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  user: z.lazy((): z.ZodType<User> => z.instanceof(User)).nullable(),
  offerorStore: z.lazy((): z.ZodType<OfferorStore> => z.instanceof(OfferorStore)).nullable(),
})

export type UserOfferorStoreData = z.infer<typeof UserOfferorStoreSchema>

export class UserOfferorStore {
  constructor(private readonly _data: z.infer<typeof UserOfferorStoreSchema>) {
    const validatedData = UserOfferorStoreSchema.parse(_data)
    this._data = validatedData
  }

  get userId() {
    return this._data.userId
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get offerorStore() {
    return this._data.offerorStore
  }

  get user() {
    return this._data.user
  }

  toObject() {
    return this._data
  }
}

export const CreateUserOfferorStoreSchema = UserOfferorStoreSchema.omit({
  createdAt: true,
  updatedAt: true,
})
