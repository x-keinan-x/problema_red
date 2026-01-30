import { z } from 'zod'

import { ContainerMaterial } from '../enums'

export const MaterialSchema = z.object({
  id: z.string().uuid(),
  entryDispatchGuideId: z.string().uuid(),
  containerMaterial: z.nativeEnum(ContainerMaterial),
  quantity: z.number(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
})

export class Material {
  constructor(private readonly _data: z.infer<typeof MaterialSchema>) {
    const validatedData = MaterialSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get entryDispatchGuideId() {
    return this._data.entryDispatchGuideId
  }

  get containerMaterial() {
    return this._data.containerMaterial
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
