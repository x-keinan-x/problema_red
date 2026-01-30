import { z } from 'zod'

export const CenterToCenterGroupSchema = z.object({
  id: z.string().uuid(),
  centerId: z.string().uuid(),
  centerGroupId: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
})

export class CenterToCenterGroup {
  constructor(private readonly _data: z.infer<typeof CenterToCenterGroupSchema>) {
    const validatedData = CenterToCenterGroupSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerId() {
    return this._data.centerId
  }

  get centerGroupId() {
    return this._data.centerGroupId
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  toObject() {
    return this._data
  }
}
