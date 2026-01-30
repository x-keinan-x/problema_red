'use server'

import { getOfferorCertificateDownloadUrlByGuideIdUseCase } from 'domain-clean/offeror-certificate/use-cases/get-download-url-by-guide-id.use-case'

export const downloadCertificateAction = async (id: string) => {
  try {
    const result = await getOfferorCertificateDownloadUrlByGuideIdUseCase(id)

    if (!result.downloadUrl) {
      return {
        success: false,
        message: 'Error al obtener el URL de descarga del certificado',
      }
    }

    return {
      success: true,
      message: 'URL de descarga del certificado obtenido exitosamente',
      downloadUrl: result.downloadUrl,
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
