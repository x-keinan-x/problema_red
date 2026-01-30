import { z } from 'zod'

export const OfferorStoreContactSchema = z.object({
  id: z.string().uuid(),
  offerorStoreId: z.string().uuid(),
  firstName: z.string().nullable(),
  fatherLastName: z.string().nullable(),
  motherLastName: z.string().nullable(),
  email: z.string().email().nullable(),
  phone: z.string().nullable(),
  type: z.string().nullable(),
  role: z.string().nullable(),
  rut: z.string().nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().optional().nullable(),
  deletedBy: z.string().optional().nullable(),
  deletedReason: z.string().optional().nullable(),
})

export type OfferorStoreContactData = z.infer<typeof OfferorStoreContactSchema>

export class OfferorStoreContact {
  constructor(private readonly _data: z.infer<typeof OfferorStoreContactSchema>) {
    const validatedData = OfferorStoreContactSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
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

  get email() {
    return this._data.email
  }

  get phone() {
    return this._data.phone
  }

  get type() {
    return this._data.type
  }

  get role() {
    return this._data.role
  }

  get rut() {
    return this._data.rut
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

  toObject() {
    return this._data
  }
}
