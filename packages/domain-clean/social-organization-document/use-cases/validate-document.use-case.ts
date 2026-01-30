import { SocialOrganizationDocumentRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { SocialOrganizationDocumentStatus, RejectionReason, HistoryAction } from 'domain-clean/enums'
import { createSocialOrganizationRequestHistoryRecordsUseCase } from 'domain-clean/social-organization-request-history/use-cases/create-history-records.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { socialOrganizationDocumentTypeTranslation } from 'translations/enums'

type ValidateDocumentParams = {
  documentId: string
  status: SocialOrganizationDocumentStatus
  rejectionReason?: RejectionReason
}

export const validateDocumentUseCase = async (params: ValidateDocumentParams) => {
  const user = await getCurrentUserUseCase()
  
  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  return unitOfWork.startTransaction(async (tx) => {
    const socialOrganizationDocumentRepository = new SocialOrganizationDocumentRepository()
    socialOrganizationDocumentRepository.setContext(tx)

    const updateData = {
      id: params.documentId,
      status: params.status,
      validatedAt: new Date().toISOString(),
      ...(params.status === SocialOrganizationDocumentStatus.REJECTED && params.rejectionReason ? {
        rejectionReason: params.rejectionReason,
      } : params.status === SocialOrganizationDocumentStatus.APPROVED ? {
        rejectionReason: null,
      } : {}),
    }

    const document = await socialOrganizationDocumentRepository.update(updateData)

    const documentTypeName = socialOrganizationDocumentTypeTranslation[document.documentType]
    const isApproved = params.status === SocialOrganizationDocumentStatus.APPROVED
    
    await createSocialOrganizationRequestHistoryRecordsUseCase({
      socialOrganizationRequestId: document.socialOrganizationRequestId,
      createdBy: user.id,
      changes: [{
        fieldChanged: isApproved ? 'documentApproved' : 'documentRejected',
        previousValue: null,
        newValue: documentTypeName,
        action: HistoryAction.UPDATE,
      }]
    }, tx)

    return document
  })
}
