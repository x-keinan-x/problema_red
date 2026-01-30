import { z } from 'zod'

import { WarehouseSublocation } from '../warehouse-sublocation/warehouse-sublocation.entity'

export const WarehouseLocationSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  abbreviation: z.string(),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  warehouseSublocations: z.lazy((): z.ZodType<WarehouseSublocation[]> => z.array(z.instanceof(WarehouseSublocation))).nullable(),
})

export type WarehouseLocationWithRelations = z.infer<typeof WarehouseLocationSchema>

export class WarehouseLocation {
  constructor(private readonly _data: z.infer<typeof WarehouseLocationSchema>) {
    const validatedData = WarehouseLocationSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get name() {
    return this._data.name
  }

  get abbreviation() {
    return this._data.abbreviation
  }

  get isActive() {
    return this._data.isActive
  }

  get warehouseSublocations() {
    return this._data.warehouseSublocations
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
