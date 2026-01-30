import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'

export interface GetSocialOrganizationDocumentDownloadUrlResponse {
  filename: string
  downloadUrl: string
}

export const getSocialOrganizationDocumentDownloadUrlFetcher = async (documentId: string): Promise<GetSocialOrganizationDocumentDownloadUrlResponse> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<GetSocialOrganizationDocumentDownloadUrlResponse>(`social-organization-requests/documents/${documentId}/download-url`)

  return data
}

export const useGetSocialOrganizationDocumentDownloadUrlFetcher = (documentId?: string) => {
  return useQuery({
    queryKey: ['social-organization-document-download-url', documentId],
    queryFn: () => getSocialOrganizationDocumentDownloadUrlFetcher(documentId!),
    enabled: !!documentId,
  })
}
