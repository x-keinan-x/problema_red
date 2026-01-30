'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ItemsGroupStatsResult } from 'domain-clean/items-group/use-cases/get-items-groups-stats.use-case'

const getItemsGroupStatsFetcher = async (): Promise<ItemsGroupStatsResult> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<ItemsGroupStatsResult>('items-groups/stats')

  return response
}

export const useGetItemsGroupStatsFetcher = () => {
  const query = useQuery({
    queryKey: ['items-group-stats'],
    queryFn: () => getItemsGroupStatsFetcher(),
  })

  return query
}
