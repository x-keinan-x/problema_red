import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface ListSubstituteGroupProductsParams {
  substituteGroupId: string
  page: number
  pageSize: number
  search?: string
}

export interface ListSubstituteGroupProductsResponse {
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

const getListSubstituteGroupProductsFetcher = async (
  params: ListSubstituteGroupProductsParams,
): Promise<ListSubstituteGroupProductsResponse> => {
  const apiClient = new ApiClient()

  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
  })

  const response = await apiClient.get<ListSubstituteGroupProductsResponse>(
    `substitute-groups/${params.substituteGroupId}/products?${searchParams}`,
  )

  return response
}

export const useListSubstituteGroupProductsFetcher = (
  params: ListSubstituteGroupProductsParams,
) => {
  const query = useQuery({
    queryKey: [
      'list-group-products',
      'substitute',
      params.substituteGroupId,
      params.page,
      params.pageSize,
      params.search,
    ],
    queryFn: () => getListSubstituteGroupProductsFetcher(params),
    enabled: !!params.substituteGroupId,
  })

  return query
}
