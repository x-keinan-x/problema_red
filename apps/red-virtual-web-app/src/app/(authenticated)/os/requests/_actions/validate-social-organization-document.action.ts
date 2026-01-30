'use server'

import { SocialOrganizationDocumentStatus, RejectionReason } from 'domain-clean/enums'
import { validateDocumentUseCase } from 'domain-clean/social-organization-document/use-cases/validate-document.use-case'

type ValidateDocumentParams = {
  documentId: string
  status: SocialOrganizationDocumentStatus
  rejectionReason?: RejectionReason
}

export const validateSocialOrganizationDocumentAction = async (params: ValidateDocumentParams) => {
  try {
    const result = await validateDocumentUseCase(params)

    return {
      success: true,
      message: 'Documento validado exitosamente',
      data: result.toObject(),
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al validar el documento'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
