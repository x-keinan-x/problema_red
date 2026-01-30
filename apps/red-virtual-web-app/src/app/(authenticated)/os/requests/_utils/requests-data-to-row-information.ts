import { SocialOrganizationRequest as SocialOrganizationRequestEntity } from 'domain-clean/social-organization-request/social-organization-request.entity'

import { SocialOrganizationRequest } from '../_components/social-organization-requests-list.columns'

export const mapRequestsApiResponseToRequests = (
  requests: SocialOrganizationRequestEntity[]
): SocialOrganizationRequest[] => {
  return requests.map((request) => ({
    id: request.id,
    requestNumber: request.requestNumber,
    status: request.status,
    applicantFullName: request.applicantFullName,
    applicantRut: request.applicantRut,
    socialOrganizationRut: request.socialOrganizationRut,
    socialOrganizationName: request.socialOrganizationName,
    assignedToName: request.assignedToName,
    createdAt: request.createdAt,
  }))
}