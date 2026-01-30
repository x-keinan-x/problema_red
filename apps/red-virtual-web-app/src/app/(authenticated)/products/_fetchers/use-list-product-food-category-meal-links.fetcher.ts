import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export type ProductFoodCategoryMealLink = {
  id: string
  productId: string
  foodCategoryMealTypeTupleId: string
}

const listProductFoodCategoryMealLinksFetcher = async (
  productId: string,
): Promise<ProductFoodCategoryMealLink[]> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<ProductFoodCategoryMealLink[]>(
    `products/${productId}/food-category-meal-links`,
  )

  return response
}

export const useListProductFoodCategoryMealLinks = (productId?: string) => {
  return useQuery({
    queryKey: ['product-food-category-meal-links', productId],
    queryFn: () => listProductFoodCategoryMealLinksFetcher(productId!),
    enabled: !!productId,
  })
}
