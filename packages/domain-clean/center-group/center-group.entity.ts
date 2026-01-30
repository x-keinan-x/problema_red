import { z } from 'zod'

import { Center } from '../center/center.entity'
import { DistributionChannel } from '../enums'

export const CenterGroupSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  distributionChannel: z.nativeEnum(DistributionChannel),
  isActive: z.boolean().default(true),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  centers: z.array(z.lazy(() => z.instanceof(Center))).optional().default([]),
})

export class CenterGroup {
  constructor(private readonly _data: z.infer<typeof CenterGroupSchema>) {
    const validatedData = CenterGroupSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get name() {
    return this._data.name
  }

  get distributionChannel() {
    return this._data.distributionChannel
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

  get centers() {
    return this._data.centers ?? []
  }

  toObject() {
    return this._data
  }
}
