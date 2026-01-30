import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

const getEntryDispatchGuideItemById = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryDispatchGuideItem>(`entry-dispatch-guide-items/${id}`)

  return data
}

export const useGetEntryDispatchGuideItemByIdFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-entry-dispatch-guide-item-by-id', id],
    queryFn: () => getEntryDispatchGuideItemById(id!),
    enabled: !!id,
  })

  return query
}
