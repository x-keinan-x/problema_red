'use server'

import { SocialOrganizationDocumentType } from 'domain-clean/enums'
import { createSocialOrganizationDocumentUseCase } from 'domain-clean/social-organization-document/use-cases/create.use-case'
import { base64ToFile } from 'utils'

export interface UploadSocialOrganizationDocumentInput {
  base64: string
  filename: string
  fileType: string
  socialOrganizationRequestId: string
  documentType: SocialOrganizationDocumentType
}

export const uploadSocialOrganizationDocumentAction = async (data: UploadSocialOrganizationDocumentInput) => {
  try {
    const file = base64ToFile(data.base64, data.filename, data.fileType);
    
    const result = await createSocialOrganizationDocumentUseCase({
      socialOrganizationRequestId: data.socialOrganizationRequestId,
      documentType: data.documentType,
      file,
    })

    return {
      success: true,
      message: 'Documento subido exitosamente',
      data: result,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al subir el documento'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
