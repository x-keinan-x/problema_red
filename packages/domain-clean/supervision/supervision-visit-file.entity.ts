import { z } from 'zod'

export const SupervisionVisitFileSchema = z.object({
  id: z.string().uuid(),
  supervisionVisitId: z.string().uuid(),
  fileUrl: z.string().url(),
  createdAt: z.string(),
})

export class SupervisionVisitFile {
  constructor(private readonly _data: z.infer<typeof SupervisionVisitFileSchema>) {
    const validatedData = SupervisionVisitFileSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get supervisionVisitId() {
    return this._data.supervisionVisitId
  }

  get fileUrl() {
    return this._data.fileUrl
  }

  get createdAt() {
    return this._data.createdAt
  }

  toObject() {
    return this._data
  }
}
