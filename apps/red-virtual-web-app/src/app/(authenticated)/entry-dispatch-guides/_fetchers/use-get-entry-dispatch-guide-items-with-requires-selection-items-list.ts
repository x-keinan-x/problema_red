import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { RequiresSelectionItem } from 'domain-clean/requires-selection-item/requires-selection-item.entity'

const getEntryDispatchGuideItemsWithRequiresSelectionItemsListFetcher = async (guideId: string) => {
  const searchParams = new URLSearchParams({ entryDispatchGuideId: guideId })
  const apiClient = new ApiClient()
  const data = await apiClient.get<{
    entryDispatchGuideItems: EntryDispatchGuideItem[]
    requiresSelectionItems: RequiresSelectionItem[]
  }>(`entry-dispatch-guide-items/list-with-requires-selection?${searchParams}`)

  return data
}

export const useGetEntryDispatchGuideItemsWithRequiresSelectionItemsListFetcher = (
  guideId?: string,
) => {
  const query = useQuery({
    queryKey: ['get-entry-dispatch-guide-items-with-requires-selection-items-list', guideId],
    queryFn: () => getEntryDispatchGuideItemsWithRequiresSelectionItemsListFetcher(guideId!),
    enabled: !!guideId,
  })

  return query
}
