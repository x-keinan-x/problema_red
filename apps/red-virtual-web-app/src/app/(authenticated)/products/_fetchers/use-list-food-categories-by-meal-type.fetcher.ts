import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { FoodCategory, MealType } from 'domain-clean/enums'

export type FoodCategoryByMealType = {
  id: string
  name: string
  foodCategory: FoodCategory
  mealType: MealType
}

const listFoodCategoriesByMealTypeFetcher = async (): Promise<FoodCategoryByMealType[]> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<FoodCategoryByMealType[]>('food-categories/to-meal-types')

  return response
}

export const useListFoodCategoriesByMealType = () => {
  return useQuery({
    queryKey: ['food-categories-by-meal-type'],
    queryFn: () => listFoodCategoriesByMealTypeFetcher(),
  })
}
