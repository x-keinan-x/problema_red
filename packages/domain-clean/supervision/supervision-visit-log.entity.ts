import { z } from 'zod'

export const SupervisionVisitLogSchema = z.object({
  id: z.string().uuid(),
  supervisionVisitId: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  byUser: z.string().uuid(),
  createdAt: z.string(),
})

export class SupervisionVisitLog {
  constructor(private readonly _data: z.infer<typeof SupervisionVisitLogSchema>) {
    const validatedData = SupervisionVisitLogSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get supervisionVisitId() {
    return this._data.supervisionVisitId
  }

  get name() {
    return this._data.name
  }

  get description() {
    return this._data.description
  }

  get byUser() {
    return this._data.byUser
  }

  get createdAt() {
    return this._data.createdAt
  }

  toObject() {
    return this._data
  }
}
