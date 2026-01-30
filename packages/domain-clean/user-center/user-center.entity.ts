import { z } from 'zod'

import { Center } from '../center/center.entity'

export const UserCenterSchema = z.object({
  userId: z.string().uuid(),
  centerId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  center: z.instanceof(Center).nullable(),
})

export class UserCenter {
  constructor(private readonly _data: z.infer<typeof UserCenterSchema>) {
    const validatedData = UserCenterSchema.parse(_data)
    this._data = validatedData
  }

  get userId() {
    return this._data.userId
  }

  get centerId() {
    return this._data.centerId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get center() {
    return this._data.center
  }

  toObject() {
    return this._data
  }
}

export const CreateUserCenterSchema = UserCenterSchema.omit({
  createdAt: true,
  updatedAt: true,
})

export type CreateUserCenter = z.infer<typeof CreateUserCenterSchema>
