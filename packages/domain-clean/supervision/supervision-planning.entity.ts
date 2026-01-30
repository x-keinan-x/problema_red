import { z } from 'zod'

import { SupervisionVisit } from './supervision-visit.entity'

export const SupervisionPlanningSchema = z.object({
  id: z.string().uuid(),
  createdBy: z.string().uuid(),
  approvedBy: z.string().uuid().nullable(),
  approvedAt: z.string().nullable(),
  date: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  supervisionVisits: z
    .lazy((): z.ZodType<SupervisionVisit[]> => z.array(z.instanceof(SupervisionVisit)))
    .nullable(),
})

export class SupervisionPlanning {
  constructor(private readonly _data: z.infer<typeof SupervisionPlanningSchema>) {
    const validatedData = SupervisionPlanningSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get createdBy() {
    return this._data.createdBy
  }

  get approvedBy() {
    return this._data.approvedBy
  }

  get approvedAt() {
    return this._data.approvedAt
  }

  get date() {
    return this._data.date
  }

  get supervisionVisits() {
    return this._data.supervisionVisits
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
