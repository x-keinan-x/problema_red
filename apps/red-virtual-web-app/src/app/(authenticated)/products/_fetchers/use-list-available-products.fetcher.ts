import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface ListAvailableProductsParams {
  substituteGroupId?: string
  complementaryGroupId?: string
  isFood?: boolean
  page: number
  pageSize: number
  search?: string
}

export interface ListAvailableProductsResponse {
  products: {
    id: string
    name: string
    familyName: string
  }[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getListAvailableProductsFetcher = async (
  params: ListAvailableProductsParams,
): Promise<ListAvailableProductsResponse> => {
  const apiClient = new ApiClient()

  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(typeof params.isFood === 'boolean' && { isFood: params.isFood.toString() }),
    ...(params.substituteGroupId && { substituteGroupId: params.substituteGroupId }),
    ...(params.complementaryGroupId && { complementaryGroupId: params.complementaryGroupId }),
  })

  const response = await apiClient.get<ListAvailableProductsResponse>(
    `products/available?${searchParams}`,
  )

  return response
}

export const useListAvailableProductsFetcher = (params: ListAvailableProductsParams) => {
  const query = useQuery({
    queryKey: [
      'list-available-products',
      params.substituteGroupId,
      params.complementaryGroupId,
      params.isFood,
      params.page,
      params.pageSize,
      params.search,
    ],
    queryFn: () => getListAvailableProductsFetcher(params),
    enabled: true,
  })

  return query
}
