'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ValidateEntryDispatchGuideStatsResult } from 'domain-clean/entry-dispatch-guide/use-cases/get-validate-list-stats.use-case'

const getValidateEntryDispatchGuideStatsFetcher =
  async (): Promise<ValidateEntryDispatchGuideStatsResult> => {
    const apiClient = new ApiClient()
    const response = await apiClient.get<ValidateEntryDispatchGuideStatsResult>(
      'entry-dispatch-guides/validate/stats',
    )

    return response
  }

export const useGetValidateEntryDispatchGuideStatsFetcher = () => {
  const query = useQuery({
    queryKey: ['validate-entry-dispatch-guide-stats'],
    queryFn: () => getValidateEntryDispatchGuideStatsFetcher(),
  })

  return query
}
