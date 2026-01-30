import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { Product } from 'domain-clean/product/product.entity'

interface ListProductsResponse {
  products: Product[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getProductsListFetcher = async (searchParams: URLSearchParams) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<ListProductsResponse>(`products/list?${searchParams}`)

  return data
}

export const useGetProductsListFetcher = (searchParams: URLSearchParams, search?: string) => {
  const query = useQuery({
    queryKey: ['get-products', search],
    queryFn: () => getProductsListFetcher(searchParams),
  })

  return query
}
