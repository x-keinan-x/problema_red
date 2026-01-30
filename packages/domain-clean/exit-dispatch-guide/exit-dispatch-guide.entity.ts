import { z } from 'zod'

import { Center } from '../center/center.entity'
import { ExitDispatchGuideType } from '../enums'

export const ExitDispatchGuideSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  guideNumber: z.number().int().nonnegative(),
  type: z.nativeEnum(ExitDispatchGuideType).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  centerId: z.string().uuid().nullable(),
  center: z.instanceof(Center).nullable(),
})

export class ExitDispatchGuide {
  constructor(private readonly _data: z.infer<typeof ExitDispatchGuideSchema>) {
    const validatedData = ExitDispatchGuideSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get centerId() {
    return this._data.centerId
  }

  get center() {
    return this._data.center
  }

  get type() {
    return this._data.type
  }

  get guideNumber() {
    return this._data.guideNumber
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
