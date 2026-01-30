import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface SocialOrganizationRequestHistoryResponse {
  id: string
  socialOrganizationRequestId: string
  fieldChanged: string
  previousValue: string | null
  newValue: string | null
  action: string
  createdBy: string
  createdAt: string
  note: string | null
  createdByUser: {
    id: string
    firstName: string
    fatherLastName: string
    motherLastName: string
    fullName: string
  } | null
}

export interface SocialOrganizationRequestHistoryPaginatedResponse {
  historyRecords: SocialOrganizationRequestHistoryResponse[]
  totalCount: number
}

const getSocialOrganizationRequestHistoryFetcher = async (
  requestId: string,
  page: number = 1,
  pageSize: number = 10
): Promise<SocialOrganizationRequestHistoryPaginatedResponse> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<SocialOrganizationRequestHistoryPaginatedResponse>(
    `social-organization-requests/${requestId}/history?page=${page}&pageSize=${pageSize}`
  )

  return data
}

export const useSocialOrganizationRequestHistoryFetcher = (
  requestId?: string,
  page: number = 1,
  pageSize: number = 10
) => {
  const query = useQuery({
    queryKey: ['get-social-organization-request-history', requestId, page, pageSize],
    queryFn: () => getSocialOrganizationRequestHistoryFetcher(requestId!, page, pageSize),
    enabled: !!requestId,
  })

  return query
}
