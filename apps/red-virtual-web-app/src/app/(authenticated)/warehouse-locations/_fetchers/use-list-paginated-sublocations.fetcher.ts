import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { WarehouseSublocation } from 'domain-clean/warehouse-sublocation/warehouse-sublocation.entity'

export interface ListPaginatedSublocationsParams {
  warehouseLocationId: string
  page: number
  pageSize: number
}

export interface ListPaginatedSublocationsResponse {
  warehouseSublocations: (WarehouseSublocation & { inventoryItemsCount: number })[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const listPaginatedSublocationsFetcher = async (
  params: ListPaginatedSublocationsParams,
): Promise<ListPaginatedSublocationsResponse> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
  })

  const data = await apiClient.get<ListPaginatedSublocationsResponse>(
    `warehouse-locations/${params.warehouseLocationId}/sublocations?${searchParams.toString()}`,
  )

  return data
}

export const useListPaginatedSublocationsFetcher = (
  params: ListPaginatedSublocationsParams,
) => {
  const query = useQuery({
    queryKey: ['warehouse-sublocations', params.warehouseLocationId, params.page, params.pageSize],
    queryFn: () => listPaginatedSublocationsFetcher(params),
    enabled: !!params.warehouseLocationId,
  })

  return query
}
