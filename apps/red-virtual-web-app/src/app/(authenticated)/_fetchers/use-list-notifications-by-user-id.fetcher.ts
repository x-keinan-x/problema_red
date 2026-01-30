import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { NotificationStatus } from 'domain-clean/enums'

export interface ListNotificationsByUserIdResponse {
  id: string
  userId: string
  title: string
  content: string
  status: NotificationStatus
  createdAt: string
}

const listNotificationsByUserIdFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<ListNotificationsByUserIdResponse[]>(`users/${id}/notifications`)

  return data
}

export const useListNotificationsByUserIdFetcher = (id?: string, shouldTrigger: boolean = true) => {
  const query = useQuery({
    queryKey: ['get-notifications-by-user-id', id],
    queryFn: () => listNotificationsByUserIdFetcher(id!),
    enabled: !!id && shouldTrigger,
  })

  return query
}
