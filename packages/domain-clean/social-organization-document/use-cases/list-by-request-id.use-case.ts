import { SocialOrganizationDocumentRepository } from 'database/repositories'

export const listSocialOrganizationDocumentsByRequestIdUseCase = async (socialOrganizationRequestId: string) => {
  const socialOrganizationDocumentRepository = new SocialOrganizationDocumentRepository()
  
  const documents = await socialOrganizationDocumentRepository.listBySocialOrganizationRequestId(socialOrganizationRequestId)

  return documents
}
