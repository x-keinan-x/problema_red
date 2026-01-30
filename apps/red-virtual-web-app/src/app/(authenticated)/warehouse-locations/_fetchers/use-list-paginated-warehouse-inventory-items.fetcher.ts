import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { WarehouseInventoryItem } from 'domain-clean/warehouse-inventory-item/warehouse-inventory-item.entity'

export interface ListPaginatedWarehouseInventoryItemsParams {
  sublocationId: string
  page: number
  pageSize: number
}

export interface ListPaginatedWarehouseInventoryItemsResponse {
  warehouseInventoryItems: WarehouseInventoryItem[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const listPaginatedWarehouseInventoryItemsFetcher = async (
  params: ListPaginatedWarehouseInventoryItemsParams,
): Promise<ListPaginatedWarehouseInventoryItemsResponse> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
  })

  const data = await apiClient.get<ListPaginatedWarehouseInventoryItemsResponse>(
    `warehouse-sublocations/${params.sublocationId}/warehouse-inventory-items?${searchParams.toString()}`,
  )

  return data
}

export const useListPaginatedWarehouseInventoryItemsFetcher = (
  params: ListPaginatedWarehouseInventoryItemsParams,
) => {
  const query = useQuery({
    queryKey: [
      'warehouse-inventory-items',
      params.sublocationId,
      params.page,
      params.pageSize,
    ],
    queryFn: () => listPaginatedWarehouseInventoryItemsFetcher(params),
    enabled: !!params.sublocationId,
  })

  return query
}
