import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ItemsGroup } from 'domain-clean/items-group/items-group.entity'

interface ListItemsGroupsResponse {
  itemsGroups: ItemsGroup[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getItemsGroupsListFetcher = async (searchParams: URLSearchParams) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<ListItemsGroupsResponse>(`items-groups/list?${searchParams}`)

  return data
}

export const useGetItemsGroupsListFetcher = (searchParams: URLSearchParams, search?: string) => {
  const query = useQuery({
    queryKey: ['get-items-groups', search],
    queryFn: () => getItemsGroupsListFetcher(searchParams),
  })

  return query
}
