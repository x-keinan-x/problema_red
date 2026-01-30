import { SocialOrganizationDocumentRepository } from 'database/repositories'
import { FileStorageClientRepository } from 'file-storage-client'

export const getSocialOrganizationDocumentDownloadUrlUseCase = async (id: string) => {
  const socialOrganizationDocumentRepository = new SocialOrganizationDocumentRepository()
  const fileStorageClientRepository = new FileStorageClientRepository()

  const document = await socialOrganizationDocumentRepository.findById(id)
  
  if (!document) {
    throw new Error('Documento no encontrado')
  }

  if (!document.fileUrl) {
    throw new Error('El documento no tiene archivo asociado')
  }

  const key = fileStorageClientRepository.getKeyFromFileUrl(document.fileUrl)
  const signedUrl = await fileStorageClientRepository.getSignedUrl({ key })

  return {
    filename: fileStorageClientRepository.getFilenameFromFileUrl(document.fileUrl),
    downloadUrl: signedUrl
  }
}
