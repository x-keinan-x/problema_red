import { z } from 'zod'

import { MealType } from '../enums'

export const OperationDayMealTypeDetailSchema = z.object({
  id: z.string().uuid(),
  operationDayId: z.string().uuid(),
  mealType: z.nativeEnum(MealType),
  quantity: z.number().min(0),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
})

export class OperationDayMealTypeDetail {
  constructor(private readonly _data: z.infer<typeof OperationDayMealTypeDetailSchema>) {
    const validatedData = OperationDayMealTypeDetailSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get operationDayId() {
    return this._data.operationDayId
  }

  get mealType() {
    return this._data.mealType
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

  toObject() {
    return this._data
  }
}
