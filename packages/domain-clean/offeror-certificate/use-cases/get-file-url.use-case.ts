import { OfferorCertificateRepository } from 'database/repositories'
import { FileStorageClientRepository } from 'file-storage-client'

export const getOfferorCertificateFileUrlUseCase = async (id: string, mode: 'download' | 'view') => {
  const fileStorageClientRepository = new FileStorageClientRepository()
  const offerorCertificateRepository = new OfferorCertificateRepository()

  const offerorCertificate = await offerorCertificateRepository.getById(id)

  if (!offerorCertificate || !offerorCertificate.fileUrl) {
    throw new Error('Certificado no encontrado')
  }

  const key = fileStorageClientRepository.getKeyFromFileUrl(offerorCertificate.fileUrl)
  const url = mode === 'download'
    ? await fileStorageClientRepository.getSignedUrl({ key })
    : await fileStorageClientRepository.getViewSignedUrl({ key })

  return {
    filename: fileStorageClientRepository.getFilenameFromFileUrl(offerorCertificate.fileUrl),
    url
  }
}
