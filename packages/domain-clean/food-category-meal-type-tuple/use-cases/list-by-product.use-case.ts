import { FoodCategoryMealTypeTupleToProductsRepository } from 'database/repositories'

export const listFoodCategoryMealTypesByProductUseCase = async (productId: string) => {
  const foodCategoryMealTypeTupleToProductsRepository =
    new FoodCategoryMealTypeTupleToProductsRepository()

  return await foodCategoryMealTypeTupleToProductsRepository.listByProductId(productId)
}
