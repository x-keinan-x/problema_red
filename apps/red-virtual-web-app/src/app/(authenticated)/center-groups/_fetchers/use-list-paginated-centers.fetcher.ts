
import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { CenterStatus, Commune, Region } from 'domain-clean/enums'

export interface ListPaginatedCentersParams {
  page: number
  pageSize: number
  search?: string
  priorities?: string[]
  pickedUpDays?: string[]
  status?: CenterStatus[]
  excludeCenterGroupId?: string
  regions?: Region[]
  communes?: Commune[]
}

export interface ListPaginatedCentersResponse {
  centers: CenterWithRelations[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getListPaginatedCentersFetcher = async (
  params: ListPaginatedCentersParams,
): Promise<ListPaginatedCentersResponse> => {
  const apiClient = new ApiClient()

  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.priorities && params.priorities.length > 0 && {
      priorities: params.priorities.join(','),
    }),
    ...(params.pickedUpDays && params.pickedUpDays.length > 0 && {
      pickedUpDays: params.pickedUpDays.join(','),
    }),
    ...(params.status && params.status.length > 0 && {
      status: params.status.join(','),
    }),
    ...(params.excludeCenterGroupId && { excludeCenterGroupId: params.excludeCenterGroupId }),
    ...(params.regions && params.regions.length > 0 && {
      regions: params.regions.join(','),
    }),
    ...(params.communes && params.communes.length > 0 && {
      communes: params.communes.join(','),
    }),
  })

  const response = await apiClient.get<ListPaginatedCentersResponse>(
    `centers?${searchParams}`,
  )

  return response
}

export const useListPaginatedCentersFetcher = (params: ListPaginatedCentersParams) => {
  const query = useQuery({
    queryKey: [
      'list-paginated-centers',
      params.page,
      params.pageSize,
      params.search,
      params.priorities,
      params.pickedUpDays,
      params.status,
      params.excludeCenterGroupId,
      params.regions,
      params.communes,
    ],
    queryFn: () => getListPaginatedCentersFetcher(params),
  })

  return query
}
