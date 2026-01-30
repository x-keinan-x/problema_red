import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { SocialOrganizationDocumentWithRelations } from 'domain-clean/social-organization-document/social-organization-document.entity'

export const listSocialOrganizationDocumentsFetcher = async (requestId: string): Promise<SocialOrganizationDocumentWithRelations[]> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<SocialOrganizationDocumentWithRelations[]>(`social-organization-requests/${requestId}/documents`)

  return data
}

export const useListSocialOrganizationDocumentsFetcher = (requestId?: string) => {
  return useQuery({
    queryKey: ['social-organization-documents', requestId],
    queryFn: () => listSocialOrganizationDocumentsFetcher(requestId!),
    enabled: !!requestId,
  })
}
