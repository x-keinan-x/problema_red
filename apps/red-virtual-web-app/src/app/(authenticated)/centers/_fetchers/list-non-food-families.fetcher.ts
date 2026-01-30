import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

const listNonFoodFamiliesFetcher = async () => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<{ id: string; name: string }[]>(
    'non-food-families',
  )

  return data
}

export const useListNonFoodFamiliesFetcher = () => {
  const query = useQuery({
    queryKey: ['list-non-food-families'],
    queryFn: () => listNonFoodFamiliesFetcher(),
  })

  return query
}
