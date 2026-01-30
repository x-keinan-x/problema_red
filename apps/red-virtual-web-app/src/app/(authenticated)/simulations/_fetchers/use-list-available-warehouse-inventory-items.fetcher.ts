import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface ListAvailableWarehouseInventoryItemsParams {
  page: number
  pageSize: number
  search?: string
  withStock?: boolean[]
  familyTypes?: string[]
  channels?: string[]
  excludeIds?: string[]
}

export interface ListAvailableWarehouseInventoryItemsResponse {
  inventoryItems: Array<{
    id: string
    skuGloss: string
    productName: string
    dueDate: string | null
    availableQuantity: number
    guideNumber: string
  }>
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const listAvailableWarehouseInventoryItemsFetcher = async (
  params: ListAvailableWarehouseInventoryItemsParams,
): Promise<ListAvailableWarehouseInventoryItemsResponse> => {
  const apiClient = new ApiClient()
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.withStock && params.withStock.length > 0 && {
      withStock: params.withStock.join(','),
    }),
    ...(params.familyTypes && params.familyTypes.length > 0 && {
      familyTypes: params.familyTypes.join(','),
    }),
    ...(params.channels && params.channels.length > 0 && {
      channels: params.channels.join(','),
    }),
    ...(params.excludeIds && params.excludeIds.length > 0 && {
      excludeIds: params.excludeIds.join(','),
    }),
  })

  const data = await apiClient.get<ListAvailableWarehouseInventoryItemsResponse>(
    `warehouse-inventory-items?${searchParams.toString()}`,
  )

  return data
}

export const useListAvailableWarehouseInventoryItemsFetcher = (
  params: ListAvailableWarehouseInventoryItemsParams,
) => {
  const query = useQuery({
    queryKey: [
      'list-available-warehouse-inventory-items',
      params.page,
      params.pageSize,
      params.search,
      params.withStock,
      params.familyTypes,
      params.channels,
      params.excludeIds,
    ],
    queryFn: () => listAvailableWarehouseInventoryItemsFetcher(params),
  })

  return query
}
