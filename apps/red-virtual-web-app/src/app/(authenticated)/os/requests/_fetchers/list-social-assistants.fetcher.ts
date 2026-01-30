import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface SocialAssistantData {
  id: string
  rut: string
  firstName: string
  fatherLastName: string
  motherLastName: string
  phone: string
  email: string
}

const listSocialAssistantsFetcher = async (roles: number[]) => {
  const apiClient = new ApiClient()
  const users = await apiClient.get<SocialAssistantData[]>(`users/roles?roles=${roles.join(',')}`)

  return users
}

export const useListSocialAssistantsFetcher = (roles?: number[]) => {
  const query = useQuery({
    queryKey: ['list-social-assistants', roles],
    queryFn: () => listSocialAssistantsFetcher(roles!),
    enabled: !!roles?.length,
  })

  return query
}
