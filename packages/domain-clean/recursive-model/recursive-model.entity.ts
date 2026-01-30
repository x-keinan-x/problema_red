import { z } from 'zod'

import { Priority } from '../enums'

export const RecursiveModelSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  name: z.string(),
  isActive: z.boolean(),
  isDefault: z.boolean(),
  priorities: z.array(z.nativeEnum(Priority)).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class RecursiveModel {
  constructor(private readonly _data: z.infer<typeof RecursiveModelSchema>) {
    const validatedData = RecursiveModelSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get name() {
    return this._data.name
  }

  get isActive() {
    return this._data.isActive
  }

  get isDefault() {
    return this._data.isDefault
  }

  get priorities() {
    return this._data.priorities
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

export type RecursiveModelData = InstanceType<typeof RecursiveModel>
