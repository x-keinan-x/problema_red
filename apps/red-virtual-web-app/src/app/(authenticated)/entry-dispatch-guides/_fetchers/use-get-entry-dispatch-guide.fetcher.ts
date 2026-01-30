import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuide } from 'domain-clean/entry-dispatch-guide/entry-dispatch-guide.entity'

const getEntryDispatchGuideById = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryDispatchGuide>(`entry-dispatch-guides/${id}`)

  return data
}

export const useGetEntryDispatchGuideById = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-entry-dispatch-guide-by-id', id],
    queryFn: () => getEntryDispatchGuideById(id!),
    enabled: !!id,
  })

  return query
}
