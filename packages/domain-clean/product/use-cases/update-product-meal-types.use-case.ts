import { syncProductMealTypesUseCase } from './sync-product-meal-types.use-case'

export const updateProductMealTypesUseCase = async (
  productId: string,
  foodCategoryMealTypeIds: string[],
) => {
  return await syncProductMealTypesUseCase({
    productId,
    foodCategoryMealTypeTupleIds: foodCategoryMealTypeIds,
  })
}
