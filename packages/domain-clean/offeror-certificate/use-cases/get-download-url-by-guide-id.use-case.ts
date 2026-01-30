import { EntryDispatchGuideRepository } from 'database/repositories'
import { FileStorageClientRepository } from 'file-storage-client'

export const getOfferorCertificateDownloadUrlByGuideIdUseCase = async (id: string) => {
  const fileStorageClientRepository = new FileStorageClientRepository()
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()

  const entryDispatchGuide = await entryDispatchGuideRepository.getById(id, {
    offerorCertificate: true,
  })

  const offerorCertificate = entryDispatchGuide?.offerorCertificate

  if (!offerorCertificate || !offerorCertificate.fileUrl) {
    throw new Error('Certificado no encontrado')
  }

  const key = fileStorageClientRepository.getKeyFromFileUrl(offerorCertificate.fileUrl)
  const signedUrl = await fileStorageClientRepository.getSignedUrl({ key })

  return {
    filename: fileStorageClientRepository.getFilenameFromFileUrl(offerorCertificate.fileUrl),
    downloadUrl: signedUrl,
  }
}
