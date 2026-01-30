import { z } from 'zod'

import { Weekday } from '../enums'
import { OperationDayMealTypeDetail } from '../operation-day-meal-type-detail/operation-day-meal-type-detail.entity'
import { OperationDayNonFoodDetail } from '../operation-day-non-food-detail/operation-day-non-food-detail.entity'

export const OperationDaySchema = z.object({
  id: z.string().uuid(),
  centerConfigurationId: z.string().uuid(),
  dayOfWeek: z.nativeEnum(Weekday),
  isActive: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  mealTypeDetails: z.array(z.instanceof(OperationDayMealTypeDetail)).optional().default([]),
  nonFoodDetails: z.array(z.instanceof(OperationDayNonFoodDetail)).optional().default([]),
})

export class OperationDay {
  constructor(private readonly _data: z.infer<typeof OperationDaySchema>) {
    const validatedData = OperationDaySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get centerConfigurationId() {
    return this._data.centerConfigurationId
  }

  get dayOfWeek() {
    return this._data.dayOfWeek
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

  get mealTypeDetails() {
    return this._data.mealTypeDetails
  }

  get nonFoodDetails() {
    return this._data.nonFoodDetails
  }

  toObject() {
    return this._data
  }
}
