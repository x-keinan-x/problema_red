import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { OfferItem } from 'domain-clean/offer-item/offer-item.entity'

export interface ListPaginatedOfferItemsParams {
  offerId: string
  page: number
  pageSize: number
}

export interface ListPaginatedOfferItemsResponse {
  offerItems: OfferItem[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const listPaginatedOfferItemsFetcher = async (
  params: ListPaginatedOfferItemsParams,
): Promise<ListPaginatedOfferItemsResponse> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    offerId: params.offerId,
  })

  const data = await apiClient.get<ListPaginatedOfferItemsResponse>(
    `offer-items/list?${searchParams.toString()}`,
  )

  return data
}

export const useListPaginatedOfferItemsFetcher = (params: ListPaginatedOfferItemsParams) => {
  const query = useQuery({
    queryKey: ['offer-items', params.offerId, params.page, params.pageSize],
    queryFn: () => listPaginatedOfferItemsFetcher(params),
    enabled: !!params.offerId,
  })

  return query
}
