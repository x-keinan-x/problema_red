import { FoodCategoryMealTypeTupleRepository } from 'database/repositories'

export const getAllFoodCategoryMealTypesUseCase = async () => {
  const foodCategoryMealTypeTupleRepository = new FoodCategoryMealTypeTupleRepository()

  const allOptions = await foodCategoryMealTypeTupleRepository.getAll({})

  return allOptions
}
