import { listFoodCategoryMealTypesWithCategoriesUseCase } from 'domain-clean/food-category-meal-type-tuple/use-cases'

export const listFoodCategoryMealTypeTuplesFetcher = async () => {
  try {
    const result = await listFoodCategoryMealTypesWithCategoriesUseCase()

    return result
  } catch {
    return []
  }
}
