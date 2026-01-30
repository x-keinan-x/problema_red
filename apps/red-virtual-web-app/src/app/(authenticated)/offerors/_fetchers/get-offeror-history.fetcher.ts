import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface OfferorHistoryRecord {
  id: string
  offerorId: string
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

export interface OfferorHistoryPaginatedResponse {
  historyRecords: OfferorHistoryRecord[]
  totalCount: number
}

const getOfferorHistoryFetcher = async (
  offerorId: string,
  page: number = 1,
  pageSize: number = 10
): Promise<OfferorHistoryPaginatedResponse> => {
  const apiClient = new ApiClient()
  const response = await apiClient.get<OfferorHistoryPaginatedResponse>(
    `offerors/${offerorId}/history?page=${page}&pageSize=${pageSize}`
  )

  return response
}

export const useOfferorHistoryFetcher = (
  offerorId?: string,
  page: number = 1,
  pageSize: number = 10
) => {
  const query = useQuery({
    queryKey: ['get-offeror-history', offerorId, page, pageSize],
    queryFn: () => getOfferorHistoryFetcher(offerorId!, page, pageSize),
    enabled: !!offerorId,
  })

  return query
}

export { getOfferorHistoryFetcher }
