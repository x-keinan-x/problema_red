import { z } from 'zod'

import { RecursiveModel as RecursiveModelEntity } from '../recursive-model/recursive-model.entity'

export const RecursiveModelDetailSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  recursiveModelId: z.string().uuid(),
  distance: z.number().nonnegative(),
  notify: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  recursiveModel: z.lazy(() => z.instanceof(RecursiveModelEntity)).nullable(),
})

export class RecursiveModelDetail {
  constructor(private readonly _data: z.infer<typeof RecursiveModelDetailSchema>) {
    const validatedData = RecursiveModelDetailSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get recursiveModelId() {
    return this._data.recursiveModelId
  }

  get distance() {
    return this._data.distance
  }

  get notify() {
    return this._data.notify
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

  get recursiveModel() {
    return this._data.recursiveModel
  }

  toObject() {
    return this._data
  }
}

export type RecursiveModelDetailData = InstanceType<typeof RecursiveModelDetail>

export type RecursiveModelDetailPlain = z.infer<typeof RecursiveModelDetailSchema>
