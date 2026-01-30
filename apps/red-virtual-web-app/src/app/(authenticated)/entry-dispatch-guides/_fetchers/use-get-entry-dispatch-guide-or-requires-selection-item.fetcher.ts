import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

const getEntryDispatchGuideOrSelectionItemById = async (
  id: string,
  requiresSelection?: boolean,
) => {
  const searchParams = new URLSearchParams({
    requiresSelection: String(requiresSelection),
  })

  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryDispatchGuideItem>(
    `entry-dispatch-guide-or-requires-selection-items/${id}?${searchParams}`,
  )

  return data
}

export const useGetEntryDispatchGuideOrRequiresSelectionItemByIdFetcher = (
  id?: string,
  requiresSelection?: boolean,
) => {
  const query = useQuery({
    queryKey: ['get-entry-dispatch-guide-or-requires-selection-item-by-id', id],
    queryFn: () => getEntryDispatchGuideOrSelectionItemById(id!, requiresSelection),
    enabled: !!id,
  })

  return query
}
