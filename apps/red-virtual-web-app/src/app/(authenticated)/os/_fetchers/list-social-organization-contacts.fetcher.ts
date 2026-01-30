import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { SocialOrganizationContactData } from 'domain-clean/social-organization-contact/social-organization-contact.entity'

const listSocialOrganizationContactsFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<SocialOrganizationContactData[]>(
    `social-organizations/${id}/contacts`,
  )

  return data
}

export const useSocialOrganizationContactsFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-social-organization-contacts', id],
    queryFn: () => listSocialOrganizationContactsFetcher(id!),
    enabled: !!id,
  })

  return query
}
