import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

const getSocialOrganizationRequestDetailFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get(`social-organization-requests/${id}`)

  return data
}

export const useSocialOrganizationRequestDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-social-organization-request', id],
    queryFn: () => getSocialOrganizationRequestDetailFetcher(id as string),
    enabled: !!id,
  })

  return query
}
