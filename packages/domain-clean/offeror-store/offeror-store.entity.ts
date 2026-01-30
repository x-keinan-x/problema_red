import { z } from 'zod'

import { Commune, OfferorStoreStatus, Region } from '../enums'
import { Offeror as OfferorEntity } from '../offeror/offeror.entity'
import { RecursiveModel as RecursiveModelEntity } from '../recursive-model/recursive-model.entity'

export const OfferorStoreSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  offerorId: z.string().uuid(),
  recursiveModelId: z.string().uuid().nullable(),
  name: z.string().min(1),
  status: z.nativeEnum(OfferorStoreStatus),
  internalCode: z.number(),
  addressStreet: z.string().nullable(),
  addressNumber: z.string().nullable(),
  addressNotes: z.string().nullable(),
  commune: z.nativeEnum(Commune).nullable(),
  region: z.nativeEnum(Region).nullable(),
  coordLat: z.string().nullable(),
  coordLng: z.string().nullable(),
  retirementSchedule: z.string().nullable(),
  retirementNotes: z.string().nullable(),
  indeterminateReason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  offeror: z.lazy(() => z.instanceof(OfferorEntity)).nullable(),
  recursiveModel: z.lazy(() => z.instanceof(RecursiveModelEntity)).nullable(),
})

export class OfferorStore {
  constructor(private readonly _data: z.infer<typeof OfferorStoreSchema>) {
    const validatedData = OfferorStoreSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get offerorId() {
    return this._data.offerorId
  }

  get recursiveModelId() {
    return this._data.recursiveModelId
  }

  get name() {
    return this._data.name
  }

  get status() {
    return this._data.status
  }

  get internalCode() {
    return this._data.internalCode
  }

  get addressStreet() {
    return this._data.addressStreet
  }

  get addressNumber() {
    return this._data.addressNumber
  }

  get addressNotes() {
    return this._data.addressNotes
  }

  get commune() {
    return this._data.commune
  }

  get region() {
    return this._data.region
  }

  get coordLat() {
    return this._data.coordLat
  }

  get coordLng() {
    return this._data.coordLng
  }

  get retirementSchedule() {
    return this._data.retirementSchedule
  }

  get retirementNotes() {
    return this._data.retirementNotes
  }

  get indeterminateReason() {
    return this._data.indeterminateReason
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

  get offeror() {
    return this._data.offeror
  }

  get recursiveModel() {
    return this._data.recursiveModel
  }

  toObject() {
    return this._data
  }
}
