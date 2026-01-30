import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { DonationBoxItemWithRelations } from 'domain-clean/donation-box-item/donation-box-item.entity'
import { ExitRecoveryRateExemptionRequestWithRelations } from 'domain-clean/exit-recovery-rate-exemption-request/exit-recovery-rate-exemption-request.entity'
import { OfferItemWithRelations } from 'domain-clean/offer-item/offer-item.entity'

export type ExitRecoveryRateExemptionRequest = {
  exitRecoveryRateExemptionRequest: ExitRecoveryRateExemptionRequestWithRelations
  offerItems?: OfferItemWithRelations[]
  donationBoxItems?: DonationBoxItemWithRelations[]
}

const getExitRecoveryRateExemptionRequestFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<ExitRecoveryRateExemptionRequest>(`recovery-rates/exemption/exit/${id}`)

  return data
}

export const useGetExitRecoveryRateExemptionRequestFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-exit-recovery-rate-exemption-request', id],
    queryFn: () => getExitRecoveryRateExemptionRequestFetcher(id!),
    enabled: !!id,
  })

  return query
}
