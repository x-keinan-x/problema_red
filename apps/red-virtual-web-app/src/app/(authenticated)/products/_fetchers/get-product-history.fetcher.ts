import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface ProductHistoryRecord {
  id: string
  productId: string
  fieldChanged: string
  previousValue: string | null
  newValue: string | null
  action: string
  createdBy: string
  createdAt: string
  note: string | null
  createdByUser: {
    id: string
    firstName: string
    fatherLastName: string
    motherLastName: string
    fullName: string
  } | null
}

export interface ProductHistoryPaginatedResponse {
  historyRecords: ProductHistoryRecord[]
  totalCount: number
}

const getProductHistoryFetcher = async (
  productId: string,
  page: number = 1,
  pageSize: number = 10
): Promise<ProductHistoryPaginatedResponse> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<ProductHistoryPaginatedResponse>(
    `products/${productId}/history?page=${page}&pageSize=${pageSize}`
  )

  return response
}

export const useProductHistoryFetcher = (
  productId?: string,
  page: number = 1,
  pageSize: number = 10
) => {
  const query = useQuery({
    queryKey: ['get-product-history', productId, page, pageSize],
    queryFn: () => getProductHistoryFetcher(productId!, page, pageSize),
    enabled: !!productId,
  })

  return query
}

export { getProductHistoryFetcher }
