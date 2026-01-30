import { z } from 'zod'

import { FamilyType, ItemsGroupStatus } from '../enums'

export const ItemsGroupSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  createdBy: z.string().uuid().nullable(),
  type: z.nativeEnum(FamilyType),
  name: z.string(),
  status: z.nativeEnum(ItemsGroupStatus),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
})

export class ItemsGroup {
  constructor(private readonly _data: z.infer<typeof ItemsGroupSchema>) {
    const validatedData = ItemsGroupSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get createdBy() {
    return this._data.createdBy
  }

  get type() {
    return this._data.type
  }

  get name() {
    return this._data.name
  }

  get status() {
    return this._data.status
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
