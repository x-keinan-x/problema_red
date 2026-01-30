'use server'

import { deleteSocialOrganizationDocumentUseCase } from 'domain-clean/social-organization-document/use-cases/delete.use-case'

export const deleteSocialOrganizationDocumentAction = async (documentId: string) => {
  try {
    await deleteSocialOrganizationDocumentUseCase(documentId)

    return {
      success: true,
      message: 'Documento eliminado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al eliminar el documento'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
