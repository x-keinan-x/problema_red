import { z } from 'zod'

import { Commune, Region } from '../enums'

export const ZoneSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  name: z.string().min(1),
  description: z.string().nullable(),
  communes: z.array(z.nativeEnum(Commune)).nullable(),
  regions: z.array(z.nativeEnum(Region)).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class Zone {
  constructor(private readonly _data: z.infer<typeof ZoneSchema>) {
    const validatedData = ZoneSchema.parse(_data)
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

  get description() {
    return this._data.description
  }

  get communes() {
    return this._data.communes
  }

  get regions() {
    return this._data.regions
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

  get isDeleted() {
    return this._data.deletedAt !== null
  }

  toObject() {
    return this._data
  }
}
