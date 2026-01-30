'use client'

import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult } from 'domain-clean/requires-selection-item/use-cases/get-adjustments-and-entry-dispatch-guide-items-by-requires-selection-item-id.use-case'

const getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdFetcher = async (
  id: string,
): Promise<getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult> => {
  const apiClient = new ApiClient()
  const response =
    await apiClient.get<getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCaseResult>(
      `requires-selection-items/get-adjustments-and-entry-dispatch-guide-items/${id}`,
    )

  return response
}

export const useGetAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdFetcher = (
  id?: string,
) => {
  const query = useQuery({
    queryKey: ['get-adjustments-and-entry-dispatch-guide-items', id],
    queryFn: () => getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdFetcher(id!),
    enabled: !!id,
  })

  return query
}
