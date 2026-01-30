import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterOfferWithRelations } from 'domain-clean/center-offer/center-offer.entity'

export interface GetCenterOfferBySupplyRequestIdFetcherParams {
  centerSupplyRequestId: string
  enabled?: boolean
}

const getCenterOfferBySupplyRequestIdFetcher = async (centerSupplyRequestId: string) => {
  const apiClient = new ApiClient()
  const centerOffer = await apiClient.get<CenterOfferWithRelations>(
    `center-offers/supply-request/${centerSupplyRequestId}`
  )

  return centerOffer
}

export const useGetCenterOfferBySupplyRequestIdFetcher = ({
  centerSupplyRequestId
}: GetCenterOfferBySupplyRequestIdFetcherParams) => {
  const query = useQuery({
    queryKey: ['centerOffer', centerSupplyRequestId],
    queryFn: () => getCenterOfferBySupplyRequestIdFetcher(centerSupplyRequestId),
    enabled: !!centerSupplyRequestId,
  })

  return query
}
