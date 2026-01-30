import { useQuery } from '@tanstack/react-query'
import { ApiClient } from 'api-client'
import { ApplicantRelationWithOS, BeneficiariesRange, Commune, Region, SocialOrganizationActivityType, SocialOrganizationType, SocialOrganizationRequestRejectionReason, SocialOrganizationRequestStatus } from 'domain-clean/enums'

import { SocialAssistantData } from '../_fetchers/list-social-assistants.fetcher'

export interface GetSocialOrganizationRequestDetailResponse {
  id: string
  requestNumber: number
  status: SocialOrganizationRequestStatus
  socialOrganizationRut: string
  socialOrganizationName: string
  socialOrganizationLegalName: string
  socialOrganizationType: SocialOrganizationType
  socialOrganizationCommune: Commune
  socialOrganizationActivityType: SocialOrganizationActivityType
  socialOrganizationRegion: Region
  beneficiariesRange: BeneficiariesRange
  operatingCommunes: Commune[]
  validatedAt: string | null
  validatedBy: string | null
  applicantRut: string
  applicantName: string
  applicantFirstLastName: string
  applicantSecondLastName: string
  applicantEmail: string
  applicantPhone: string
  applicantRelationWithOS: ApplicantRelationWithOS
  legalRepresentativeRut: string
  legalRepresentativeFirstName: string
  legalRepresentativeFatherLastName: string
  legalRepresentativeMotherLastName: string
  legalRepresentativeEmail: string
  legalRepresentativePhone: string
  legalRepresentativeMobile: string
  expirationDays: number | null
  approvedByCoordinatorOS: boolean | null
  assignedUser: SocialAssistantData | null
  rejectionReason: SocialOrganizationRequestRejectionReason | null
  observations: string | null
  inactivityDays: number | null
  createdAt: string
  updatedAt: string | null
}

const getSocialOrganizationRequestDetailFetcher = async (id: string): Promise<GetSocialOrganizationRequestDetailResponse> => {
  const apiClient = new ApiClient()
  const data = await apiClient.get<GetSocialOrganizationRequestDetailResponse>(`social-organization-requests/${id}`)

  return data
}

export const useSocialOrganizationRequestDetailFetcher = (id?: string) => {
  const query = useQuery({
    queryKey: ['get-social-organization-request-detail', id],
    queryFn: () => getSocialOrganizationRequestDetailFetcher(id!),
    enabled: !!id,
  })

  return query
}
