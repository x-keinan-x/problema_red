import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { PackagingData } from 'domain-clean/packaging/packaging.entity'

const getPackagingsByInternalSkuDetailIdFetcher = async (internalSkuDetailId: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<PackagingData[]>(
    `packagings/internal-sku-id/${internalSkuDetailId}`,
  )

  return data
}

export const useGetPackagingsByInternalSkuDetailIdFetcher = (internalSkuDetailId?: string) => {
  const query = useQuery({
    queryKey: ['get-packagings-by-internal-sku-id', internalSkuDetailId],
    queryFn: () => getPackagingsByInternalSkuDetailIdFetcher(internalSkuDetailId!),
    enabled: !!internalSkuDetailId,
  })

  return query
}
