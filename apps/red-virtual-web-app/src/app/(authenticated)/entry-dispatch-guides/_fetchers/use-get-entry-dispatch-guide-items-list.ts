import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'

const getEntryDispatchGuideItemsListFetcher = async (guideId: string) => {
  const searchParams = new URLSearchParams({ id: guideId })
  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryDispatchGuideItem[]>(
    `entry-dispatch-guide-items/list?${searchParams}`,
  )

  return data
}

export const useGetEntryDispatchGuideItemsListFetcher = (guideId?: string) => {
  const query = useQuery({
    queryKey: ['get-entry-dispatch-guide-items-list', guideId],
    queryFn: () => getEntryDispatchGuideItemsListFetcher(guideId!),
    enabled: !!guideId,
  })

  return query
}
