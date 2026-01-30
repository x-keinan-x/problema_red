import { z } from 'zod'

import { LoadType, StorageType } from '../enums'
import { OfferorStore } from '../offeror-store/offeror-store.entity'

export const ScheduledStoreEntrySchema = z.object({
  id: z.string().uuid(),
  offerorStoreId: z.string().uuid(),
  loadType: z.nativeEnum(LoadType).nullable(),
  storageType: z.nativeEnum(StorageType),
  notes: z.string().nullable(),
  scheduledDate: z.string(),
  scheduledTime: z.string(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export class ScheduledStoreEntry {
  private readonly _data: z.infer<typeof ScheduledStoreEntrySchema> & {
    offerorStore?: OfferorStore | null
  }

  constructor(
    data: z.infer<typeof ScheduledStoreEntrySchema> & {
      offerorStore?: OfferorStore | null
    }
  ) {
    const validatedData = ScheduledStoreEntrySchema.parse(data)
    this._data = { ...validatedData, offerorStore: data.offerorStore }
  }

  get id() {
    return this._data.id
  }

  get offerorStoreId() {
    return this._data.offerorStoreId
  }

  get loadType() {
    return this._data.loadType
  }

  get storageType() {
    return this._data.storageType
  }

  get notes() {
    return this._data.notes
  }

  get scheduledDate() {
    return this._data.scheduledDate
  }

  get scheduledTime() {
    return this._data.scheduledTime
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

  get offerorStore() {
    return this._data.offerorStore
  }

  toObject() {
    return this._data
  }
}
