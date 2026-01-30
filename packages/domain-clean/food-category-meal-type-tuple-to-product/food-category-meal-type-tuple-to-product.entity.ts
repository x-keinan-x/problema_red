import { z } from 'zod'

import { FoodCategoryMealTypeTuple } from '../food-category-meal-type-tuple/food-category-meal-type-tuple.entity'
import { Product } from '../product/product.entity'

export const FoodCategoryMealTypeTupleToProductSchema = z.object({
  id: z.string().uuid(),
  foodCategoryMealTypeTupleId: z.string().uuid(),
  productId: z.string().uuid(),
  isPrimary: z.boolean().default(false),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
})

export class FoodCategoryMealTypeTupleToProduct {
  private readonly _data: z.infer<typeof FoodCategoryMealTypeTupleToProductSchema> & {
    foodCategoryMealTypeTuple?: FoodCategoryMealTypeTuple | null
    product?: Product | null
  }

  constructor(
    data: z.infer<typeof FoodCategoryMealTypeTupleToProductSchema> & {
      foodCategoryMealTypeTuple?: FoodCategoryMealTypeTuple | null
      product?: Product | null
    },
  ) {
    const validated = FoodCategoryMealTypeTupleToProductSchema.parse(data)
    this._data = {
      ...validated,
      foodCategoryMealTypeTuple: data.foodCategoryMealTypeTuple,
      product: data.product,
    }
  }

  // 🧠 Getters
  get id() {
    return this._data.id
  }

  get foodCategoryMealTypeTupleId() {
    return this._data.foodCategoryMealTypeTupleId
  }

  get productId() {
    return this._data.productId
  }

  get isPrimary() {
    return this._data.isPrimary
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

  // Relaciones opcionales
  get foodCategoryMealTypeTuple() {
    return this._data.foodCategoryMealTypeTuple
  }

  get product() {
    return this._data.product
  }

  toObject() {
    return this._data
  }
}
