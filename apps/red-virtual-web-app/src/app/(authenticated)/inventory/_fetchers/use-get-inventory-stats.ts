'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InventoryStatsResult } from 'domain-clean/warehouse-inventory-item/use-cases/get-inventory-stats.use-case'

const getInventoryStatsFetcher = async (): Promise<InventoryStatsResult> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<InventoryStatsResult>('inventory/stats')

  return response
}

export const useGetInventoryStatsFetcher = () => {
  const query = useQuery({
    queryKey: ['inventory-stats'],
    queryFn: () => getInventoryStatsFetcher(),
  })

  return query
}
