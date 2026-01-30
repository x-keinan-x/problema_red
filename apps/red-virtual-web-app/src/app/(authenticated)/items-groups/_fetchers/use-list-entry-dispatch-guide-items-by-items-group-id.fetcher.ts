import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

const listEntryDispatchGuideItemsByItemsGroupIdFetcher = async (itemsGroupId: string) => {
  const searchParams = new URLSearchParams({ itemsGroupId })
  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryDispatchGuideItem[]>(
    `entry-dispatch-guide-items/list?${searchParams}`,
  )

  return data
}

export const useListEntryDispatchGuideItemsByItemsGroupIdFetcher = (itemsGroupId?: string) => {
  const query = useQuery({
    queryKey: ['list-entry-dispatch-guide-items-by-items-group-id', itemsGroupId],
    queryFn: () => listEntryDispatchGuideItemsByItemsGroupIdFetcher(itemsGroupId!),
    enabled: !!itemsGroupId,
  })

  return query
}
