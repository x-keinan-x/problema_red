import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { AdjustmentType } from 'domain-clean/enums'
import { InventoryAdjustmentReasonPlain } from 'domain-clean/inventory-adjustment-reason/inventory-adjustment-reason.entity'

const getInventoryAdjustmentReasonsListFetcher = async (adjustmentType: AdjustmentType) => {
  const searchParams = new URLSearchParams({ adjustmentType })
  const apiClient = new ApiClient()
  const data = await apiClient.get<InventoryAdjustmentReasonPlain[]>(
    `inventory-adjustment-reasons/list?${searchParams}`,
  )

  return data
}

export const useGetInventoryAdjustmentReasonsFetcher = (adjustmentType?: AdjustmentType) => {
  const query = useQuery({
    queryKey: ['get-inventory-adjustment-reasons-list', adjustmentType],
    queryFn: () => getInventoryAdjustmentReasonsListFetcher(adjustmentType!),
    enabled: !!adjustmentType,
  })

  return query
}
