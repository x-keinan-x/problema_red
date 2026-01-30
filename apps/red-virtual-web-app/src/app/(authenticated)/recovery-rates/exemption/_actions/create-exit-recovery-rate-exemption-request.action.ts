'use server'

import { createExitRecoveryRateExemptionRequestUseCase } from 'domain-clean/exit-recovery-rate-exemption-request/use-cases/create-exit-recovery-rate-exemption-request.use-case'
import { revalidatePath } from 'next/cache'

export const createExitRecoveryRateExemptionRequestAction = async (data: {
  guideNumber: number
  reason?: string
}) => {
  try {
    const result = await createExitRecoveryRateExemptionRequestUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la solicitud de excepción de tasa de recuperación',
      }
    }

    revalidatePath('/recovery-rates/exemption')

    return {
      success: true,
      message: 'Solicitud de excepción de tasa de recuperación creada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear la solicitud de excepción de tasa de recuperación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
