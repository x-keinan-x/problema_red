import { FoodCategory, MealType } from 'domain-clean/enums'
import { z } from 'zod'

import { FoodCategoryMealTypeTupleToProduct } from '../food-category-meal-type-tuple-to-product/food-category-meal-type-tuple-to-product.entity'

export const FoodCategoryMealTypeTupleSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  foodCategory: z.nativeEnum(FoodCategory),
  mealType: z.nativeEnum(MealType),
  assignmentOrder: z.number().int().nonnegative(),
  createdAt: z.string(),
  updatedAt: z.string(),
})

export class FoodCategoryMealTypeTuple {
  private readonly _data: z.infer<typeof FoodCategoryMealTypeTupleSchema> & {
    foodCategoryMealTypeTupleToProducts?: FoodCategoryMealTypeTupleToProduct[] | null
  }

  constructor(
    data: z.infer<typeof FoodCategoryMealTypeTupleSchema> & {
      foodCategoryMealTypeTupleToProducts?: FoodCategoryMealTypeTupleToProduct[] | null
    },
  ) {
    const validated = FoodCategoryMealTypeTupleSchema.parse(data)
    this._data = {
      ...validated,
      foodCategoryMealTypeTupleToProducts: data.foodCategoryMealTypeTupleToProducts,
    }
  }
  get id() {
    return this._data.id
  }

  get displayId() {
    return this._data.displayId
  }

  get foodCategory() {
    return this._data.foodCategory
  }

  get mealType() {
    return this._data.mealType
  }

  get assignmentOrder() {
    return this._data.assignmentOrder
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get foodCategoryMealTypeTupleToProducts() {
    return this._data.foodCategoryMealTypeTupleToProducts
  }

  toObject() {
    return this._data
  }
}
