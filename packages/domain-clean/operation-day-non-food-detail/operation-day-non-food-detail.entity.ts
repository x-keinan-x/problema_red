import { z } from 'zod'

import { Family } from '../family/family.entity'

export const OperationDayNonFoodDetailSchema = z.object({
  id: z.string().uuid(),
  operationDayId: z.string().uuid(),
  familyId: z.string().uuid(),
  quantity: z.number().min(0),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  family: z.instanceof(Family).optional().nullable(),
})

export class OperationDayNonFoodDetail {
  constructor(private readonly _data: z.infer<typeof OperationDayNonFoodDetailSchema>) {
    const validatedData = OperationDayNonFoodDetailSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get operationDayId() {
    return this._data.operationDayId
  }

  get familyId() {
    return this._data.familyId
  }

  get quantity() {
    return this._data.quantity
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get family() {
    return this._data.family
  }

  toObject() {
    return this._data
  }
}
