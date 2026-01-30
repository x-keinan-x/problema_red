import { FoodCategoryMealTypeTupleRepository } from 'database/repositories'

export const listFoodCategoryMealTypesWithCategoriesUseCase = async () => {
  const foodCategoryMealTypeRepository = new FoodCategoryMealTypeTupleRepository()

  return await foodCategoryMealTypeRepository.list({})
}
