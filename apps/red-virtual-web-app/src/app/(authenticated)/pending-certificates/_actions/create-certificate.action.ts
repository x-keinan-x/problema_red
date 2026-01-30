'use server'

import { createOfferorCertificateUseCase, CreateOfferorCertificateParams } from 'domain-clean/offeror-certificate/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createCertificateAction = async (data: CreateOfferorCertificateParams) => {
  try {
    const result = await createOfferorCertificateUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al generar el certificado',
      }
    }

    revalidatePath('/pending-certificates')

    return {
      success: true,
      message: 'Certificado generado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al generar el certificado'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
