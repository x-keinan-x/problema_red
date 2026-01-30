import { SocialOrganizationDocumentRepository, SocialOrganizationRequestRepository } from 'database/repositories'
import { SocialOrganizationDocumentInput } from 'database/schema'
import { unitOfWork } from 'database/unit-of-work'
import { HistoryAction, SocialOrganizationRequestStatus } from 'domain-clean/enums'
import { createSocialOrganizationRequestHistoryRecordsUseCase } from 'domain-clean/social-organization-request-history/use-cases/create-history-records.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { FileStorageClientRepository } from 'file-storage-client'
import { socialOrganizationDocumentTypeTranslation } from 'translations'

type CreateSocialOrganizationDocumentParams = Omit<SocialOrganizationDocumentInput, 'fileUrl'> & {
  file: File
}

export const createSocialOrganizationDocumentUseCase = async (params: CreateSocialOrganizationDocumentParams) => {
  const user = await getCurrentUserUseCase()
  
  if (!user) {
    throw new Error('Usuario no encontrado')
  }

  return unitOfWork.startTransaction(async (tx) => {
    const socialOrganizationDocumentRepository = new SocialOrganizationDocumentRepository()
    socialOrganizationDocumentRepository.setContext(tx)
    const socialOrganizationRequestRepository = new SocialOrganizationRequestRepository()
    socialOrganizationRequestRepository.setContext(tx)
    const fileStorageClientRepository = new FileStorageClientRepository()

    const key = fileStorageClientRepository.generateSocialOrganizationDocumentKey(
      params.socialOrganizationRequestId, 
      socialOrganizationDocumentTypeTranslation[params.documentType], 
      params.file
    )

    await fileStorageClientRepository.uploadFile({
      key,
      file: params.file,
      metadata: {
        'social-organization-document-type': params.documentType,
      },
    })

    const fileUrl = fileStorageClientRepository.getFileUrlFromKey(key)

    const document = await socialOrganizationDocumentRepository.create({
      ...params,
      fileUrl,
    })

    const documentTypeName = socialOrganizationDocumentTypeTranslation[params.documentType]
    
    const currentRequest = await socialOrganizationRequestRepository.getById(params.socialOrganizationRequestId)
    
    if (currentRequest && currentRequest.status !== SocialOrganizationRequestStatus.DOCUMENTATION) {
      await socialOrganizationRequestRepository.update(params.socialOrganizationRequestId, {
        status: SocialOrganizationRequestStatus.DOCUMENTATION,
      })
    }
    
    await createSocialOrganizationRequestHistoryRecordsUseCase({
      socialOrganizationRequestId: params.socialOrganizationRequestId,
      createdBy: user.id,
      changes: [{
        fieldChanged: 'documentUploaded',
        previousValue: null,
        newValue: documentTypeName,
        action: HistoryAction.CREATE,
      }]
    }, tx)

    return document.toObject()
  })
}
