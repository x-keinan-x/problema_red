import { z } from 'zod'

export const OfferorDocumentSchema = z.object({
  id: z.string().uuid(),
  offerorId: z.string().uuid().nullable(),
  name: z.string().min(1),
  description: z.string().min(1),
  documentUrl: z.string().url(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class OfferorDocument {
  constructor(private readonly _data: z.infer<typeof OfferorDocumentSchema>) {
    const validatedData = OfferorDocumentSchema.parse(_data);
    this._data = validatedData;
  }

  get id() {
    return this._data.id;
  }

  get offerorId() {
    return this._data.offerorId;
  }

  get name() {
    return this._data.name;
  }

  get description() {
    return this._data.description;
  }

  get documentUrl() {
    return this._data.documentUrl;
  }

  get createdAt() {
    return this._data.createdAt;
  }

  get updatedAt() {
    return this._data.updatedAt;
  }

  get deletedAt() {
    return this._data.deletedAt;
  }

  get deletedBy() {
    return this._data.deletedBy;
  }

  get deletedReason() {
    return this._data.deletedReason;
  }

  toObject() {
    return this._data;
  }
}
