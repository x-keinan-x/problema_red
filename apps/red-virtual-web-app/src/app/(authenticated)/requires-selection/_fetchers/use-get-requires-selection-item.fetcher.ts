import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { RequiresSelectionItemPlain } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

const getRequiresSelectionItemById = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<RequiresSelectionItemPlain>(`requires-selection-items/${id}`)

  return data
}

export const useGetRequiresSelectionItemByIdFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-requires-selection-item-by-id', id],
    queryFn: () => getRequiresSelectionItemById(id!),
    enabled: !!id,
  })

  return query
}
