'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { RequiresSelectionItemStatsResult } from 'domain-clean/requires-selection-item/use-cases/get-stats.use-case'

const getRequiresSelectionItemStatsFetcher =
  async (): Promise<RequiresSelectionItemStatsResult> => {
    const apiClient = new ApiClient()
    const response = await apiClient.get<RequiresSelectionItemStatsResult>(
      'requires-selection-items/stats',
    )

    return response
  }

export const useGetRequiresSelectionItemStatsFetcher = () => {
  const query = useQuery({
    queryKey: ['requires-selection-item-stats'],
    queryFn: () => getRequiresSelectionItemStatsFetcher(),
  })

  return query
}
