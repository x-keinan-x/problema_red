import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { UserData } from 'domain-clean/user/user.entity'

export interface SocialOrganizationUsersResponse {
  userId: string
  socialOrganizationId: string
  createdAt: string
  updatedAt: string | null
  user: UserData
}

const listSocialOrganizationUsersFetcher = async (id: string): Promise<SocialOrganizationUsersResponse[]> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<SocialOrganizationUsersResponse[]>(
    `social-organizations/${id}/users`,
  )

  return data
}

export const useSocialOrganizationUsersFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-social-organization-users', id],
    queryFn: () => listSocialOrganizationUsersFetcher(id!),
    enabled: !!id,
  })

  return query
}
