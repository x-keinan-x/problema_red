import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InternalSkuData } from 'domain-clean/internal-sku/internal-sku.entity'

const getInternalSkuDetailByOfferorSkuFetcher = async (
  offerorSkuCode: string,
  offerorId?: string,
) => {
  const searchParams = offerorId ? new URLSearchParams({ offerorId }) : undefined
  const apiClient = new ApiClient()
  const data = await apiClient.get<{ internalSku: InternalSkuData }>(
    `internal-skus/offeror-sku-code/${offerorSkuCode}?${searchParams}`,
  )

  return data
}

export const useGetInternalSkuDetailByOfferorSkuFetcher = (
  offerorSkuCode?: string,
  offerorId?: string,
) => {
  const query = useQuery({
    queryKey: ['get-internal-sku-detail-by-offeror-sku-code', offerorSkuCode],
    queryFn: () => getInternalSkuDetailByOfferorSkuFetcher(offerorSkuCode!, offerorId),
    enabled: !!offerorSkuCode,
  })

  return query
}
