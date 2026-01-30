'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InternalSkuStatsResult } from 'domain-clean/internal-sku/use-cases'

const getRecoveryRateStatsFetcher = async (): Promise<InternalSkuStatsResult> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<InternalSkuStatsResult>('recovery-rates/stats')

  return response
}

export const useGetRecoveryRateStatsFetcher = () => {
  const query = useQuery({
    queryKey: ['recovery-rate-stats'],
    queryFn: () => getRecoveryRateStatsFetcher(),
  })

  return query
}
