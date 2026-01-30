import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { EntryDispatchGuideItem } from 'domain-clean/entry-dispatch-guide-item/entry-dispatch-guide-item.entity'
import { EntryRecoveryRateExemptionRequestWithRelations } from 'domain-clean/entry-recovery-rate-exemption-request/entry-recovery-rate-exemption-request.entity'

export type EntryRecoveryRateExemptionRequest = {
  entryRecoveryRateExemptionRequest: EntryRecoveryRateExemptionRequestWithRelations
  entryDispatchGuideItems?: EntryDispatchGuideItem[]
}

const getEntryRecoveryRateExemptionRequestFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<EntryRecoveryRateExemptionRequest>(`recovery-rates/exemption/entry/${id}`)

  return data
}

export const useGetEntryRecoveryRateExemptionRequestFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-entry-recovery-rate-exemption-request', id],
    queryFn: () => getEntryRecoveryRateExemptionRequestFetcher(id!),
    enabled: !!id,
  })

  return query
}
