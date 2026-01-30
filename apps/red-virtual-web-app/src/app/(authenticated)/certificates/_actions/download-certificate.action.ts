'use server'

import { getOfferorCertificateFileUrlUseCase } from 'domain-clean/offeror-certificate/use-cases/get-file-url.use-case'

export const downloadCertificateAction = async (id: string) => {
  try {
    const result = await getOfferorCertificateFileUrlUseCase(id, 'download')

    if (!result.url) {
      return {
        success: false,
        message: 'Error al obtener el URL de descarga del certificado',
      }
    }

    return {
      success: true,
      message: 'URL de descarga del certificado obtenido exitosamente',
      downloadUrl: result.url,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al obtener el URL de descarga del certificado'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
