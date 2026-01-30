import { SocialOrganizationDocumentRepository } from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'
import { HistoryAction } from 'domain-clean/enums'
import { createSocialOrganizationRequestHistoryRecordsUseCase } from 'domain-clean/social-organization-request-history/use-cases/create-history-records.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { FileStorageClientRepository } from 'file-storage-client'
import { socialOrganizationDocumentTypeTranslation } from 'translations/enums'

export const deleteSocialOrganizationDocumentUseCase = async (documentId: string) => {
  const user = await getCurrentUserUseCase()
  
  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  return unitOfWork.startTransaction(async (tx) => {
    const socialOrganizationDocumentRepository = new SocialOrganizationDocumentRepository()
    socialOrganizationDocumentRepository.setContext(tx)
    const fileStorageClientRepository = new FileStorageClientRepository()

    const document = await socialOrganizationDocumentRepository.findById(documentId)

    if (document?.fileUrl) {
      const key = fileStorageClientRepository.getKeyFromFileUrl(document.fileUrl)
      await fileStorageClientRepository.deleteFile({ key })
    }

    await socialOrganizationDocumentRepository.delete(documentId)

    if (document) {
      const documentTypeName = socialOrganizationDocumentTypeTranslation[document.documentType]
      
      await createSocialOrganizationRequestHistoryRecordsUseCase({
        socialOrganizationRequestId: document.socialOrganizationRequestId,
        createdBy: user.id,
        changes: [{
          fieldChanged: 'documentDeleted',
          previousValue: documentTypeName,
          newValue: null,
          action: HistoryAction.DELETE,
        }]
      }, tx)
    }

    return document
  })
}
