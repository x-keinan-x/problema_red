import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import type { Description } from 'domain-clean/description/description.entity'
import { Commune, Priority, Region, SocialOrganizationType } from 'domain-clean/enums'

export interface GetSocialOrganizationDetailFetcherParams {
  id: string
}

export interface GetSocialOrganizationDetailResponse {
  id: string
  rut: string | null
  legalName: string | null
  name: string
  addressStreet: string | null
  addressNumber: string | null
  commune: Commune | null
  region: Region | null
  activity: string | null
  type: SocialOrganizationType
  description: Description | null
  disabledReason: string | null
  resolutionNumber: string | null
  resolutionDate: string | null
  legalRepresentativeName: string | null
  legalRepresentativeRUT: string | null
  legalRepresentativeEmail: string | null
  coordLat: string | null
  coordLng: string | null
  status: string
  priority: Priority
  inclusionDate: string | null
  createdAt: string
}

const getSocialOrganizationFetcher = async (id: string) => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<GetSocialOrganizationDetailResponse>(
    `social-organizations/${id}`,
  )

  return data
}

export const useSocialOrganizationFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-social-organization', id],
    queryFn: () => getSocialOrganizationFetcher(id ?? ''),
    enabled: !!id,
  })

  return query
}
