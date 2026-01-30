import { unitOfWork } from 'database'
import { EntryDispatchGuideRepository, OfferorCertificateRepository, OfferorRepository } from 'database/repositories'
import { FileStorageClientRepository } from 'file-storage-client'
import { sendOfferorCertificateEmail } from 'mailer'
import { createOfferorCertificatePdf } from 'pdf-manager'

import { OfferorCertificateStatus } from '../../enums'
import { getCurrentUserUseCase } from '../../user/use-cases/get-current-user.use-case'

export interface InstitutionData {
  name: string
  rut: string
  address: string
  legalRepresentativeName: string
  legalRepresentativeRut: string
}

export interface CreateOfferorCertificateParams {
  offerorId: string
  city: string
  certificateDate: string
  receiverInstitution: InstitutionData
  deliverInstitution: InstitutionData
  intermediaryInstitution: InstitutionData
  dispatchGuides: {
    id: string
    guideType: string
    guideNumber: string
    guideDate: string
    receptionDate: string
  }[]
  certifierName: string
  certifierRut: string
}

export const createOfferorCertificateUseCase = async (params: CreateOfferorCertificateParams) => {
  const offerorCertificateRepository = new OfferorCertificateRepository()
  const fileStorageClientRepository = new FileStorageClientRepository()
  const entryDispatchGuideRepository = new EntryDispatchGuideRepository()
  const offerorRepository = new OfferorRepository()

  const offeror = await offerorRepository.getById(params.offerorId)
  const currentUser = await getCurrentUserUseCase()

  if (!offeror) {
    throw new Error('Oferente no encontrado')
  }

  const key = fileStorageClientRepository.generateOfferorCertificateDocumentKey(params.offerorId)
  const fileUrl = fileStorageClientRepository.getFileUrlFromKey(key)

  const offerorCertificate = await unitOfWork.startTransaction(async (tx) => {
    entryDispatchGuideRepository.setContext(tx)
    offerorCertificateRepository.setContext(tx)

    const createdOfferorCertificate = await offerorCertificateRepository.create({
      offerorId: params.offerorId,
      fileUrl,
      createdBy: currentUser?.id,
    })

    await entryDispatchGuideRepository.updateMany(
      params.dispatchGuides.map((guide) => guide.id),
      {
        offerorCertificateId: createdOfferorCertificate.id,
      },
    )

    return createdOfferorCertificate
  })

  const pdfFile = await createOfferorCertificatePdf({
    ...params,
    certificateNumber: String(offerorCertificate.certificateNumber),
  })

  await fileStorageClientRepository.uploadFile({
    key,
    file: pdfFile,
    metadata: {
      offerorId: params.offerorId,
    },
  })

  if (offeror.legalRepresentativeEmail && offeror.legalRepresentativeName) {
    await sendOfferorCertificateEmail({
      userEmail: offeror.legalRepresentativeEmail,
      userFullName: offeror.legalRepresentativeName,
      certificateFile: pdfFile,
    })

    await offerorCertificateRepository.update({
      id: offerorCertificate.id,
      status: OfferorCertificateStatus.SENT,
    })
  }

  return offerorCertificate
}
