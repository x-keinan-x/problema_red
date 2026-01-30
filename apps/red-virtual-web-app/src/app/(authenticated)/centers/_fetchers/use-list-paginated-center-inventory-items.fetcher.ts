import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterInventoryItem } from 'domain-clean/center-inventory-item/center-inventory-item.entity'

export interface ListPaginatedCenterInventoryItemsParams {
  centerId: string
  page: number
  pageSize: number
  isFood: boolean
  isAssigned: boolean
}

export interface ListPaginatedCenterInventoryItemsResponse {
  centerInventoryItems: CenterInventoryItem[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const listPaginatedCenterInventoryItemsFetcher = async (
  params: ListPaginatedCenterInventoryItemsParams,
): Promise<ListPaginatedCenterInventoryItemsResponse> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    centerId: params.centerId,
    isFood: params.isFood.toString(),
    isAssigned: params.isAssigned.toString(),
  })

  const data = await apiClient.get<ListPaginatedCenterInventoryItemsResponse>(
    `center-inventory-items/list?${searchParams.toString()}`,
  )

  return data
}

export const useListPaginatedCenterInventoryItemsFetcher = (
  params: ListPaginatedCenterInventoryItemsParams,
) => {
  const query = useQuery({
    queryKey: ['center-inventory-items', params.centerId, params.page, params.pageSize, params.isFood, params.isAssigned],
    queryFn: () => listPaginatedCenterInventoryItemsFetcher(params),
    enabled: !!params.centerId,
  })

  return query
}
