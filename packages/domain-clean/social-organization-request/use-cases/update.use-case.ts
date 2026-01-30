import { SocialOrganizationRequestRepository, UserRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { 
  ApplicantRelationWithOS, 
  SocialOrganizationRequestStatus,
  SocialOrganizationActivityType,
  SocialOrganizationType,
  BeneficiariesRange,
  Region,
  Commune,
  SocialOrganizationRequestRejectionReason
} from 'domain-clean/enums'
import { sendOsRequestUploadDocumentsEmail, sendOsRequestStatusChangedEmail } from 'mailer'
import { socialOrganizationRequestRejectionReasonTranslation } from 'translations'

import { createSocialOrganizationRequestHistoryRecordsUseCase } from '../../social-organization-request-history/use-cases/create-history-records.use-case'
import { detectSocialOrganizationRequestChanges } from '../../social-organization-request-history/utils/detect-changes'

export interface UpdateSocialOrganizationRequestParams {
  id: string
  status?: SocialOrganizationRequestStatus
  hasLegalPersonality?: boolean
  socialOrganizationName?: string
  socialOrganizationRut?: string
  socialOrganizationLegalName?: string
  socialOrganizationType?: SocialOrganizationType
  socialOrganizationActivityType?: SocialOrganizationActivityType
  socialOrganizationRegion?: Region
  socialOrganizationCommune?: Commune
  beneficiariesRange?: BeneficiariesRange
  operatingCommunes?: Commune[]
  applicantName?: string
  applicantFirstLastName?: string
  applicantSecondLastName?: string
  applicantEmail?: string
  applicantPhone?: string
  applicantRut?: string
  applicantRelationWithOS?: ApplicantRelationWithOS
  legalRepresentativeRut?: string
  legalRepresentativeFirstName?: string
  legalRepresentativeFatherLastName?: string
  legalRepresentativeMotherLastName?: string
  legalRepresentativeEmail?: string
  legalRepresentativePhone?: string
  legalRepresentativeMobile?: string
  assignedTo?: string | null
  expirationDays?: number
  rejectionReason?: SocialOrganizationRequestRejectionReason
  observations?: string
  reactivationReason?: string
  validatedBy?: string
  validatedAt?: string
  updatedBy?: string
  inactivityDays?: number | null
}

export const updateSocialOrganizationRequestUseCase = async (params: UpdateSocialOrganizationRequestParams) => {
  const { updatedBy, ...updateParams } = params
  
  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
  const userRepository = new UserRepository()

  const currentRequest = await socialOrganizationRequestRepository.getById(params.id)
  if (!currentRequest) {
    throw new Error('Social organization request not found')
  }

  const changes = detectSocialOrganizationRequestChanges(currentRequest, updateParams)

  if (changes.length > 0 && updateParams.assignedTo !== undefined) {
    const assignedToChange = changes.find(c => c.fieldChanged === 'assignedTo')
    if (assignedToChange) {
      if (assignedToChange.previousValue) {
        const previousUser = await userRepository.getById(assignedToChange.previousValue)
        assignedToChange.previousValue = previousUser?.fullName || assignedToChange.previousValue
      }
      if (assignedToChange.newValue) {
        const newUser = await userRepository.getById(assignedToChange.newValue)
        assignedToChange.newValue = newUser?.fullName || assignedToChange.newValue
      }
    }
  }

  return await unitOfWork.startTransaction(async (tx) => {
    socialOrganizationRequestRepository.setContext(tx)

    const updatedSocialOrganizationRequest = await socialOrganizationRequestRepository.update(params.id, updateParams)

    if (changes.length > 0 && updatedBy) {
      await createSocialOrganizationRequestHistoryRecordsUseCase({
        socialOrganizationRequestId: updatedSocialOrganizationRequest.id,
        createdBy: updatedBy,
        changes
      }, tx)
    }

    const statusChange = changes.find(c => c.fieldChanged === 'status')
    if (statusChange && statusChange.newValue === SocialOrganizationRequestStatus.PRE_APPROVED) {
      await sendOsRequestUploadDocumentsEmail({
        applicantEmail: updatedSocialOrganizationRequest.applicantEmail,
        userFullName: updatedSocialOrganizationRequest.applicantFullName,
      })
    } else if (statusChange && (
      statusChange.newValue === SocialOrganizationRequestStatus.APPROVED ||
      statusChange.newValue === SocialOrganizationRequestStatus.REJECTED ||
      statusChange.newValue === SocialOrganizationRequestStatus.INACTIVE
    )) {
      const rejectionReason = updatedSocialOrganizationRequest.rejectionReason
        ? socialOrganizationRequestRejectionReasonTranslation[updatedSocialOrganizationRequest.rejectionReason]
        : null

      await sendOsRequestStatusChangedEmail({
        applicantEmail: updatedSocialOrganizationRequest.applicantEmail,
        userFullName: updatedSocialOrganizationRequest.applicantFullName,
        rejectionReason,
        observations: updatedSocialOrganizationRequest.observations,
        socialOrganizationRequestStatus: updatedSocialOrganizationRequest.status,
      })
    }

    return updatedSocialOrganizationRequest
  })
}
