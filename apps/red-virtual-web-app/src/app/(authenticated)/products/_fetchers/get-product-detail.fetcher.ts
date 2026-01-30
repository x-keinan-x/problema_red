import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ProductWithRelations } from 'domain-clean/product/product.entity'

export interface GetProductDetailParams {
  productId: string | null
}

const getProductDetailFetcher = async (productId: string): Promise<ProductWithRelations> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<ProductWithRelations>(`products/${productId}`)

  return response
}

export const useGetProductDetailFetcher = ({ productId }: GetProductDetailParams) => {
  const query = useQuery({
    queryKey: ['product-detail', productId],
    queryFn: () => getProductDetailFetcher(productId!),
    enabled: !!productId,
  })

  return query
}
