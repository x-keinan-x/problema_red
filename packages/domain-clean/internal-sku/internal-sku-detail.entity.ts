import { z } from 'zod'

import { InventoryLocation, InventorySubLocation, UnitOfMeasure } from '../enums'
import { InternalSku } from './internal-sku.entity'

export const InternalSkuDetailSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  internalSkuId: z.string().uuid(),
  gloss: z.string(),
  certificateGloss: z.string().nullable(),
  volumeWeight: z.number().nullable(),
  measurementUnit: z.nativeEnum(UnitOfMeasure),
  retirementNormDays: z.number().nullable(),
  appliesCenterBasket: z.boolean(),
  appliesNoBasket: z.boolean(),
  appliesCollation: z.boolean(),
  inventoryLocation: z.nativeEnum(InventoryLocation).nullable(),
  inventorySubLocation: z.nativeEnum(InventorySubLocation).nullable(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  internalSku: z.lazy(() => z.instanceof(InternalSku)).nullable(),
})

export class InternalSkuDetail {
  constructor(private readonly _data: z.infer<typeof InternalSkuDetailSchema>) {
    const validatedData = InternalSkuDetailSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get internalSkuId() {
    return this._data.internalSkuId
  }

  get gloss() {
    return this._data.gloss
  }

  get certificateGloss() {
    return this._data.certificateGloss
  }

  get volumeWeight() {
    return this._data.volumeWeight
  }

  get measurementUnit() {
    return this._data.measurementUnit
  }

  get retirementNormDays() {
    return this._data.retirementNormDays
  }

  get appliesCenterBasket() {
    return this._data.appliesCenterBasket
  }

  get appliesNoBasket() {
    return this._data.appliesNoBasket
  }

  get appliesCollation() {
    return this._data.appliesCollation
  }

  get inventoryLocation() {
    return this._data.inventoryLocation
  }

  get inventorySubLocation() {
    return this._data.inventorySubLocation
  }

  get internalSku() {
    return this._data.internalSku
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

  get deletedAt() {
    return this._data.deletedAt
  }

  get deletedBy() {
    return this._data.deletedBy
  }

  get deletedReason() {
    return this._data.deletedReason
  }

  toObject() {
    return this._data
  }
}
