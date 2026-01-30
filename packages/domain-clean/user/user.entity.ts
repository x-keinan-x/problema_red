import { z } from 'zod'

import { UserStatus } from '../enums'

export const UserSchema = z.object({
  id: z.string().uuid(),
  firebaseUID: z.string().min(1),
  firstName: z.string().min(1),
  fatherLastName: z.string().min(1),
  motherLastName: z.string().min(1),
  rut: z.string().min(1),
  email: z.string().email(),
  phone: z.string().nullable().optional(),
  status: z.nativeEnum(UserStatus).default(UserStatus.ACTIVE),
  roles: z.array(z.number()).default([]),
  createdAt: z.string(),
  updatedAt: z.string().nullable().optional(),
})

export type UserData = z.infer<typeof UserSchema>

export class User {
  constructor(private readonly _data: z.infer<typeof UserSchema>) {
    const validatedData = UserSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get firebaseUID() {
    return this._data.firebaseUID
  }

  get firstName() {
    return this._data.firstName
  }

  get fatherLastName() {
    return this._data.fatherLastName
  }

  get motherLastName() {
    return this._data.motherLastName
  }

  get rut() {
    return this._data.rut
  }

  get email() {
    return this._data.email
  }

  get phone() {
    return this._data.phone
  }

  get status() {
    return this._data.status
  }

  get fullName() {
    return `${this.firstName} ${this.fatherLastName} ${this.motherLastName}`
  }

  get roles() {
    return this._data.roles
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return {
      ...this._data,
      fullName: this.fullName
    }
  }
}
