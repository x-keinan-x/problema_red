import { z } from 'zod'

import { SimulationStatus, SimulationType } from '../enums'
import { User } from '../user/user.entity'

export const SimulationSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  name: z.string().min(1),
  status: z.nativeEnum(SimulationStatus),
  createdById: z.string().uuid(),
  type: z.nativeEnum(SimulationType),
  fromDate: z.string(),
  toDate: z.string(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  createdByUser: z.instanceof(User).nullable(),
})

export class Simulation {
  constructor(private readonly _data: z.infer<typeof SimulationSchema>) {
    const validatedData = SimulationSchema.parse(_data)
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

  get status() {
    return this._data.status
  }

  get createdById() {
    return this._data.createdById
  }

  get type() {
    return this._data.type
  }

  get fromDate() {
    return this._data.fromDate
  }

  get toDate() {
    return this._data.toDate
  }

  get createdByUser() {
    return this._data.createdByUser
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
