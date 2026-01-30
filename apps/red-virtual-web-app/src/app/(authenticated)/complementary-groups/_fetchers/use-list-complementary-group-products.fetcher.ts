import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface ListComplementaryGroupProductsParams {
  complementaryGroupId?: string
  page: number
  pageSize: number
  search?: string
}

export interface ListComplementaryGroupProductsResponse {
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

const getListComplementaryGroupProductsFetcher = async (
  params: ListComplementaryGroupProductsParams,
): Promise<ListComplementaryGroupProductsResponse> => {
  const apiClient = new ApiClient()

  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
  })

  const response = await apiClient.get<ListComplementaryGroupProductsResponse>(
    `complementary-groups/${params.complementaryGroupId}/products?${searchParams}`,
  )

  return response
}

export const useListComplementaryGroupProductsFetcher = (
  params: ListComplementaryGroupProductsParams,
) => {
  const query = useQuery({
    queryKey: [
      'list-group-products',
      'complementary',
      params.complementaryGroupId,
      params.page,
      params.pageSize,
      params.search,
    ],
    queryFn: () => getListComplementaryGroupProductsFetcher(params),
    enabled: !!params.complementaryGroupId,
  })

  return query
}
