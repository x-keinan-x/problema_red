import { z } from 'zod'

import { Center } from '../center/center.entity'

export const CenterContactSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  fullName: z.string().nullable(),
  rut: z.string().nullable(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  mobile: z.string().nullable(),
  type: z.string().nullable(),
  role: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  center: z.lazy((): z.ZodType<Center> => z.instanceof(Center)).nullable(),
})

export class CenterContact {
  constructor(private readonly _data: z.infer<typeof CenterContactSchema>) {
    const validatedData = CenterContactSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get fullName() {
    return this._data.fullName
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

  get mobile() {
    return this._data.mobile
  }

  get type() {
    return this._data.type
  }

  get role() {
    return this._data.role
  }

  get isActive() {
    return this._data.isActive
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

  get center() {
    return this._data.center
  }

  get isDeleted() {
    return this._data.deletedAt !== null
  }

  toObject() {
    return this._data
  }
}
