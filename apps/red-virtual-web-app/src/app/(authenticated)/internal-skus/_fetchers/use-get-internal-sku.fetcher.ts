import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { InternalSku } from 'domain-clean/internal-sku/internal-sku.entity'

const getInternalSku = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<InternalSku>(`internal-skus/${id}`)

  return data
}

export const useGetInternalSkuByIdFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-internal-sku-by-id', id],
    queryFn: () => getInternalSku(id!),
    enabled: !!id,
  })

  return query
}
