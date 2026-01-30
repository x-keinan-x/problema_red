import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { CenterStatus, Region, Commune } from 'domain-clean/enums'

export interface ListCentersByGroupParams {
  centerGroupId?: string
  page: number
  pageSize: number
  search?: string
  status?: CenterStatus[]
  priorities?: string[]
  pickedUpDays?: string[]
  regions?: Region[]
  communes?: Commune[]
}

export interface ListCentersByGroupResponse {
  centers: {
    id: string
    name: string
    socialOrganization: {
      id: string
      displayId: number
      name: string
      legalName: string | null
    } | null
  }[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const getListCentersByGroupFetcher = async (
  params: ListCentersByGroupParams,
): Promise<ListCentersByGroupResponse> => {
  const apiClient = new ApiClient()

  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    pageSize: params.pageSize.toString(),
    ...(params.search && { search: params.search }),
    ...(params.status && params.status.length > 0 && { status: params.status.join(',') }),
    ...(params.priorities && params.priorities.length > 0 && {
      priorities: params.priorities.join(','),
    }),
    ...(params.pickedUpDays && params.pickedUpDays.length > 0 && {
      pickedUpDays: params.pickedUpDays.join(','),
    }),
    ...(params.regions && params.regions.length > 0 && {
      regions: params.regions.join(','),
    }),
    ...(params.communes && params.communes.length > 0 && {
      communes: params.communes.join(','),
    }),
  })

  const response = await apiClient.get<ListCentersByGroupResponse>(
    `center-groups/${params.centerGroupId}/centers?${searchParams}`,
  )

  return response
}

export const useListCentersByGroupFetcher = (params: ListCentersByGroupParams) => {
  const query = useQuery({
    queryKey: [
      'list-centers-by-group',
      params.centerGroupId,
      params.page,
      params.pageSize,
      params.search,
      params.status,
      params.priorities,
      params.pickedUpDays,
      params.regions,
      params.communes,
    ],
    queryFn: () => getListCentersByGroupFetcher(params),
    enabled: !!params.centerGroupId,
  })

  return query
}
