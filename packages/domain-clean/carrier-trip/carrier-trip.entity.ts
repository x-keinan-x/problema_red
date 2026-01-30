import { z } from 'zod'

import { Carrier } from '../carrier/carrier.entity'
import { CarrierTripCharge, CarrierTripType } from '../enums'
import { ScheduledStoreEntry } from '../scheduled-store-entry/scheduled-store-entry.entity'

export const CarrierTripSchema = z.object({
  id: z.string().uuid(),
  carrierId: z.string().uuid().nullable(),
  quantity: z.number().min(0).nullable(),
  charge: z.nativeEnum(CarrierTripCharge).nullable(),
  detail: z.string().nullable(),
  type: z.nativeEnum(CarrierTripType).nullable(),
  dueDate: z.string().nullable(),
  scheduledStoreEntryId: z.string().uuid().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
})

export type CarrierTripWithRelations = z.infer<typeof CarrierTripSchema>

export class CarrierTrip {
  private readonly _data: z.infer<typeof CarrierTripSchema> & {
    carrier?: Carrier | null
    scheduledStoreEntry?: ScheduledStoreEntry | null
  }

  constructor(
    data: z.infer<typeof CarrierTripSchema> & {
      carrier?: Carrier | null
      scheduledStoreEntry?: ScheduledStoreEntry | null
    },
  ) {
    const validatedData = CarrierTripSchema.parse(data)
    this._data = { ...validatedData, carrier: data.carrier, scheduledStoreEntry: data.scheduledStoreEntry }
  }

  get id() {
    return this._data.id
  }

  get carrierId() {
    return this._data.carrierId
  }

  get quantity() {
    return this._data.quantity
  }

  get charge() {
    return this._data.charge
  }

  get detail() {
    return this._data.detail
  }

  get type() {
    return this._data.type
  }

  get dueDate() {
    return this._data.dueDate
  }

  get scheduledStoreEntryId() {
    return this._data.scheduledStoreEntryId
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

  get carrier() {
    return this._data.carrier
  }

  get scheduledStoreEntry() {
    return this._data.scheduledStoreEntry
  }

  toObject() {
    return this._data
  }
}
