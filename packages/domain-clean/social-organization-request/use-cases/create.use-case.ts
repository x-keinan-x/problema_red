import {
  SocialOrganizationRequestRepository,
  SocialOrganizationRepository,
  SocialOrganizationRequestHistoryRepository,
} from 'database/repositories'
import { SocialOrganizationRequestInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { SocialOrganizationRequestStatus, SocialOrganizationStatus, HistoryAction } from 'domain-clean/enums'
import { sendOsRequestCreatedEmail } from 'mailer'

export const createSocialOrganizationRequestUseCase = async (
  params: SocialOrganizationRequestInput,
  createdBy?: string,
) => {
  const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
  const socialOrganizationRepository = new SocialOrganizationRepository()
  const socialOrganizationRequestHistoryRepository = new SocialOrganizationRequestHistoryRepository()

  const existingOS = await socialOrganizationRepository.findByRut(params.socialOrganizationRut)

  if (existingOS) {
    if (existingOS.status !== SocialOrganizationStatus.PENDING_APPROVAL) {
      throw new Error('The Social Organization is already in the system')
    }
  }

  return await unitOfWork.startTransaction(async (tx) => {
    socialOrganizationRequestRepository.setContext(tx)
    socialOrganizationRequestHistoryRepository.setContext(tx)

    const socialOrganizationRequest = await socialOrganizationRequestRepository.create({
      ...params,
      status: SocialOrganizationRequestStatus.SENT,
    })

    if (createdBy) {
      await socialOrganizationRequestHistoryRepository.create({
        socialOrganizationRequestId: socialOrganizationRequest.id,
        fieldChanged: 'status',
        previousValue: null,
        newValue: 'creada',
        action: HistoryAction.CREATE,
        createdBy,
        note: 'Solicitud de organización social creada',
      })

      await socialOrganizationRequestRepository.update(socialOrganizationRequest.id, {
        lastActivity: new Date().toISOString()
      })
    }

    await sendOsRequestCreatedEmail({
      applicantEmail: params.applicantEmail,
      legalRepresentativeEmail: params.legalRepresentativeEmail,
      socialOrganizationLegalName: params.socialOrganizationLegalName,
      socialOrganizationRut: params.socialOrganizationRut,
      applicantFullName: params.applicantName,
      legalRepresentativeFullName: `${
        params.legalRepresentativeFirstName
      } ${params.legalRepresentativeFatherLastName} ${params.legalRepresentativeMotherLastName}`.trim(),
    })

    return socialOrganizationRequest
  })
}
