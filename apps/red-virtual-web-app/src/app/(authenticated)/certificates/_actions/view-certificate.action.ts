'use server'

import { getOfferorCertificateFileUrlUseCase } from 'domain-clean/offeror-certificate/use-cases/get-file-url.use-case'

export const viewCertificateAction = async (id: string) => {
  try {
    const result = await getOfferorCertificateFileUrlUseCase(id, 'view')

    if (!result.url) {
      return {
        success: false,
        message: 'Error al obtener el URL de visualización del certificado',
      }
    }

    return {
      success: true,
      message: 'URL de visualización del certificado obtenido exitosamente',
      viewUrl: result.url,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al obtener el URL de visualización del certificado'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
