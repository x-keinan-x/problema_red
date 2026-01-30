import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InventoryAdjustmentPlain } from 'domain-clean/inventory-adjustment/inventory-adjustment.entity'

const getInventoryAdjustmentsListByGroupFetcher = async (groupId: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<InventoryAdjustmentPlain[]>(`inventory-adjustments/${groupId}`)

  return data
}

export const useGetInventoryAdjustmentsListByGroupFetcher = (groupId?: string) => {
  const query = useQuery({
    queryKey: ['get-inventory-adjustment-list-by-group', groupId],
    queryFn: () => getInventoryAdjustmentsListByGroupFetcher(groupId!),
    enabled: !!groupId,
  })

  return query
}
