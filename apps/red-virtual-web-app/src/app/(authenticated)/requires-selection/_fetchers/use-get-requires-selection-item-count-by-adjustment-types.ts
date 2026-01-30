'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { RequiresSelectionItemCountByAdjustmentTypeResult } from 'domain-clean/requires-selection-item-adjustment/use-cases/get-count-by-adjustment-type.use-case'

const getRequiresSelectionCountByAdjustmentTypeFetcher = async (
  requiresSelectionItemId: string,
): Promise<RequiresSelectionItemCountByAdjustmentTypeResult> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<RequiresSelectionItemCountByAdjustmentTypeResult>(
    `requires-selection-item-adjustments/${requiresSelectionItemId}`,
  )

  return response
}

export const useGetRequiresSelectionCountByAdjustmentTypeFetcher = (
  requiresSelectionItemId?: string,
) => {
  const query = useQuery({
    queryKey: ['requires-selection-item-count-by-adjustment-type', requiresSelectionItemId],
    queryFn: () => getRequiresSelectionCountByAdjustmentTypeFetcher(requiresSelectionItemId!),
    enabled: !!requiresSelectionItemId,
  })

  return query
}
