import { SocialOrganizationRequest } from 'database/schema'
import { applicantRelationWithOSTranslation } from 'translations/enums/applicant-relation-with-os'
import { beneficiariesRangeTranslation } from 'translations/enums/beneficiaries-range'
import { communeTranslation } from 'translations/enums/commune'
import { regionTranslation } from 'translations/enums/region'
import { socialOrganizationActivityTypeTranslation } from 'translations/enums/social-organization-activity-type'
import { socialOrganizationRequestRejectionReasonTranslation } from 'translations/enums/social-organization-request-rejection-reason'
import { socialOrganizationRequestStatusTranslation } from 'translations/enums/social-organization-request-status'
import { socialOrganizationTypeTranslation } from 'translations/enums/social-organization-type'

export const socialOrganizationRequestDataMapper = (socialOrganizationRequest: SocialOrganizationRequest) => {
  return {
    ...socialOrganizationRequest,
    status: socialOrganizationRequest.status ? socialOrganizationRequestStatusTranslation[socialOrganizationRequest.status] : null,
    socialOrganizationType: socialOrganizationRequest.socialOrganizationType ? socialOrganizationTypeTranslation[socialOrganizationRequest.socialOrganizationType] : null,
    socialOrganizationActivityType: socialOrganizationRequest.socialOrganizationActivityType ? socialOrganizationActivityTypeTranslation[socialOrganizationRequest.socialOrganizationActivityType] : null,
    beneficiariesRange: socialOrganizationRequest.beneficiariesRange ? beneficiariesRangeTranslation[socialOrganizationRequest.beneficiariesRange] : null,
    operatingCommunes: socialOrganizationRequest.operatingCommunes?.map(commune => 
      communeTranslation[commune]
    ).join(', ') || null,
    applicantRelationWithOS: socialOrganizationRequest.applicantRelationWithOS ? applicantRelationWithOSTranslation[socialOrganizationRequest.applicantRelationWithOS] : null,
    rejectionReason: socialOrganizationRequest.rejectionReason ? socialOrganizationRequestRejectionReasonTranslation[socialOrganizationRequest.rejectionReason] : null,
    socialOrganizationCommune: socialOrganizationRequest.socialOrganizationCommune ? communeTranslation[socialOrganizationRequest.socialOrganizationCommune] : null,
    socialOrganizationRegion: socialOrganizationRequest.socialOrganizationRegion ? regionTranslation[socialOrganizationRequest.socialOrganizationRegion] : null,
    hasLegalPersonality: socialOrganizationRequest.hasLegalPersonality ? 'Sí' : 'No',
    approvedByCoordinatorOS: socialOrganizationRequest.approvedByCoordinatorOS ? 'Sí' : 'No',
  }
}
